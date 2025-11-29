import { Injectable, Inject, Optional, InjectionToken } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

// Optional: External configuration via DI token (recommended for flexibility)
export const REDIS_CONFIG = new InjectionToken<RedisConfig>('REDIS_CONFIG');

export interface RedisConfig {
  host: string;
  port: number;
  password?: string;
  db?: number;
  serviceName: string;
}

export interface CacheStats {
  hits: number;
  misses: number;
  keys: number;
  uptime_in_seconds: number;
  used_memory: string;
  // Add more as returned by your backend
}

@Injectable({
  providedIn: 'root'
})
export class RedisService {
  private readonly config: RedisConfig;
  private readonly baseUrl: string;

  constructor(
    private http: HttpClient,
    @Optional() @Inject(REDIS_CONFIG) externalConfig?: RedisConfig
  ) {
    // Priority: injected config > environment > fallback
    this.config = externalConfig || this.getDefaultConfig();
    this.baseUrl = `/api/cache/${this.config.serviceName}`;
  }

  private getDefaultConfig(): RedisConfig {
    return {
      host: 'localhost',
      port: 6379,
      serviceName: 'redis-node',
      // You can pull from environment if available
      // serviceName: environment.redisServiceName || 'redis-node'
    };
  }

  private handleError(error: any): Observable<never> {
    console.error('RedisService Error:', error);
    return throwError(() => error);
  }

  /**
   * Get value from Redis cache
   */
  get<T = any>(key: string): Observable<T | null> {
    return this.http.get<T>(`${this.baseUrl}/${encodeURIComponent(key)}`).pipe(
      catchError(err => {
        if (err.status === 404) return [null]; // Key not found
        return this.handleError(err);
      })
    );
  }

  /**
   * Set value in Redis cache
   */
  set(key: string, value: any, ttl?: number): Observable<{ success: boolean }> {
    return this.http
      .post<{ success: boolean }>(`${this.baseUrl}/${encodeURIComponent(key)}`, { value, ttl })
      .pipe(catchError(this.handleError));
  }

  /**
   * Delete key from cache
   */
  delete(key: string): Observable<{ success: boolean }> {
    return this.http
      .delete<{ success: boolean }>(`${this.baseUrl}/${encodeURIComponent(key)}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Check if key exists
   */
  exists(key: string): Observable<boolean> {
    return this.http
      .get(`${this.baseUrl}/${encodeURIComponent(key)}/exists`, { responseType: 'text' })
      .pipe(
        map(res => res === 'true'),
        catchError(err => {
          if (err.status === 404) return [false];
          return this.handleError(err);
        })
      );
  }

  /**
   * Get multiple values (MGET)
   */
  mget<T = any>(keys: string[]): Observable<(T | null)[]> {
    if (!keys.length) return [[]] as any;
    return this.http
      .post<(T | null)[]>(`${this.baseUrl}/mget`, { keys })
      .pipe(catchError(this.handleError));
  }

  /**
   * Set multiple values (MSET)
   */
  mset(data: Record<string, any>, ttl?: number): Observable<{ success: boolean }> {
    return this.http
      .post<{ success: boolean }>(`${this.baseUrl}/mset`, { data, ttl })
      .pipe(catchError(this.handleError));
  }

  /**
   * Clear entire cache for this service
   */
  clear(): Observable<{ cleared: number }> {
    return this.http
      .delete<{ cleared: number }>(`${this.baseUrl}/clear`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Get cache statistics
   */
  getStats(): Observable<CacheStats> {
    return this.http
      .get<CacheStats>(`${this.baseUrl}/stats`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Get current configuration (read-only copy)
   */
  getConfig(): Readonly<RedisConfig> {
    return { ...this.config };
  }

  /**
   * Update configuration at runtime (use carefully!)
   */
  updateConfig(partialConfig: Partial<RedisConfig>): void {
    if (partialConfig.serviceName && partialConfig.serviceName !== this.config.serviceName) {
      console.warn('Changing serviceName at runtime is not recommended and will not affect existing URLs.');
    }
    Object.assign(this.config, partialConfig);
  }
}