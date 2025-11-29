import { Component, OnInit, Injector } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { SidebarComponent } from './components/sidebar/sidebar';
import { FooterComponent } from './components/footer/footer';
import { TranslationService } from './services/translation';
import { DataService } from './services/data';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, SidebarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  currentRoute = '';

  constructor(
    private translation: TranslationService,
    private router: Router,
    private injector: Injector
  ) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentRoute = event.url;
    });
    this.currentRoute = this.router.url;
  }

  ngOnInit() {
    const lang = this.translation.getCurrentLang();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Make DataService available globally for onclick handlers
    const dataService = this.injector.get(DataService);
    (window as any).dataService = dataService;
    
    // Update currentRoute on initialization
    this.currentRoute = this.router.url;
  }

  isLoginPage(): boolean {
    // Check if current route is login
    return this.currentRoute === '/login' || this.currentRoute === '';
  }
}
