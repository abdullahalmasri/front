import { Injectable } from '@angular/core';

interface StoredFile {
  id: string;
  name: string;
  type: string;
  size: number;
  data: string; // Base64 encoded
  uploadTime: number;
  section?: string;
}

@Injectable({
  providedIn: 'root'
})
export class FileStorageService {
  private readonly STORAGE_KEY = 'hwkm_file_storage';
  private readonly MAX_STORAGE_SIZE = 50 * 1024 * 1024; // 50MB limit

  constructor() {
    this.cleanupExpiredFiles();
  }

  private getStorage(): StoredFile[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading from storage:', error);
      return [];
    }
  }

  private setStorage(files: StoredFile[]): void {
    try {
      // Check total size before storing
      const totalSize = files.reduce((sum, file) => sum + file.size, 0);
      if (totalSize > this.MAX_STORAGE_SIZE) {
        // Remove oldest files if storage is too large
        files.sort((a, b) => a.uploadTime - b.uploadTime);
        while (files.length > 0 && totalSize > this.MAX_STORAGE_SIZE) {
          const removed = files.shift();
          if (removed) {
            const removedSize = removed.size;
            if (totalSize - removedSize <= this.MAX_STORAGE_SIZE) {
              break;
            }
          }
        }
      }
      
      const jsonString = JSON.stringify(files);
      const jsonSize = new Blob([jsonString]).size;
      
      // Check if JSON string is too large (localStorage limit is usually 5-10MB)
      if (jsonSize > 4 * 1024 * 1024) { // 4MB safety limit
        console.warn('Storage data is too large, removing oldest files');
        // Keep only the 5 most recent files
        files.sort((a, b) => b.uploadTime - a.uploadTime);
        files = files.slice(0, 5);
      }
      
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(files));
      console.log(`Files saved to storage: ${files.length} files, total size: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
    } catch (error) {
      console.error('Error writing to storage:', error);
      // If storage is full, try to clear old files
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        console.warn('Storage quota exceeded, clearing old files');
        this.clearOldFiles();
        try {
          // Try again with fewer files
          files.sort((a, b) => b.uploadTime - a.uploadTime);
          files = files.slice(0, 3); // Keep only 3 most recent
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(files));
          console.log('Files saved after cleanup');
        } catch (e) {
          console.error('Storage still full after cleanup:', e);
          throw new Error('لا يمكن حفظ الملف. التخزين المحلي ممتلئ. يرجى حذف بعض الملفات أو استخدام متصفح عادي (ليس وضع التصفح الخاص)');
        }
      } else {
        throw error;
      }
    }
  }

  private clearOldFiles(): void {
    const files = this.getStorage();
    // Keep only the 10 most recent files
    const sorted = files.sort((a, b) => b.uploadTime - a.uploadTime);
    const kept = sorted.slice(0, 10);
    this.setStorage(kept);
  }

  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        // Remove data URL prefix
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  private base64ToBlob(base64: string, mimeType: string): Blob {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  }

  async uploadFile(file: File, section?: string): Promise<string> {
    const fileId = this.generateFileId();
    const base64 = await this.fileToBase64(file);
    
    const storedFile: StoredFile = {
      id: fileId,
      name: file.name,
      type: file.type || 'application/octet-stream',
      size: file.size,
      data: base64,
      uploadTime: Date.now(),
      section: section
    };

    const files = this.getStorage();
    files.push(storedFile);
    this.setStorage(files);

    return fileId;
  }

  async getFile(fileId: string): Promise<StoredFile | null> {
    const files = this.getStorage();
    const file = files.find(f => f.id === fileId);
    
    if (!file) {
      return null;
    }

    if (this.isFileExpired(file)) {
      this.deleteFile(fileId);
      return null;
    }

    return file;
  }

  async getFileByName(name: string): Promise<StoredFile | null> {
    const files = this.getStorage();
    const file = files
      .filter(f => !this.isFileExpired(f))
      .filter(f => f.name === name)
      .sort((a, b) => b.uploadTime - a.uploadTime)[0];
    
    return file || null;
  }

  async getAllFiles(section?: string): Promise<StoredFile[]> {
    const files = this.getStorage();
    const filtered = files
      .filter(f => !this.isFileExpired(f))
      .filter(f => !section || f.section === section)
      .sort((a, b) => b.uploadTime - a.uploadTime);
    
    console.log(`Loaded ${filtered.length} files${section ? ` for section: ${section}` : ''} from storage`);
    return filtered;
  }

  async deleteFile(fileId: string): Promise<void> {
    const files = this.getStorage();
    const filtered = files.filter(f => f.id !== fileId);
    this.setStorage(filtered);
  }

  async deleteFileByName(name: string): Promise<void> {
    const files = this.getStorage();
    const filtered = files.filter(f => f.name !== name);
    this.setStorage(filtered);
  }

  async downloadFile(fileId: string): Promise<void> {
    const file = await this.getFile(fileId);
    if (!file) {
      throw new Error('File not found or expired');
    }

    const blob = this.base64ToBlob(file.data, file.type);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  async viewFile(fileId: string): Promise<void> {
    const file = await this.getFile(fileId);
    if (!file) {
      throw new Error('File not found or expired');
    }

    const blob = this.base64ToBlob(file.data, file.type);
    const url = URL.createObjectURL(blob);
    
    const newWindow = window.open(url, '_blank');
    if (!newWindow) {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.click();
    }
    
    setTimeout(() => URL.revokeObjectURL(url), 100);
  }

  async getFileBlob(fileId: string): Promise<Blob | null> {
    const file = await this.getFile(fileId);
    if (!file) {
      return null;
    }
    return this.base64ToBlob(file.data, file.type);
  }

  private isFileExpired(file: StoredFile): boolean {
    const now = Date.now();
    const age = now - file.uploadTime;
    const maxAge = 30 * 24 * 60 * 60 * 1000; // 30 days
    return age > maxAge;
  }

  private async cleanupExpiredFiles(): Promise<void> {
    const files = this.getStorage();
    const validFiles = files.filter(f => !this.isFileExpired(f));
    if (validFiles.length !== files.length) {
      this.setStorage(validFiles);
    }
  }

  private generateFileId(): string {
    return `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  async getStorageInfo(): Promise<{ totalFiles: number; totalSize: number }> {
    const files = await this.getAllFiles();
    const totalSize = files.reduce((sum, file) => sum + file.size, 0);
    return {
      totalFiles: files.length,
      totalSize: totalSize
    };
  }
}

