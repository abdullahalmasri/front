import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { TranslationService } from '../../services/translation';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent {
  currentRoute = '';

  menuItems = [
    { route: '/home', icon: 'fa-home', key: 'home' },
    { route: '/company-settings', icon: 'fa-building', key: 'companySettings' },
    { route: '/users', icon: 'fa-user-friends', key: 'users', text: 'المستخدمين' },
    { route: '/governance', icon: 'fa-shield-alt', key: 'governance' },
    { route: '/general-assembly', icon: 'fa-users', key: 'generalAssembly' },
    { route: '/board-directors', icon: 'fa-building', key: 'boardOfDirectors' },
    { route: '/committees', icon: 'fa-layer-group', key: 'committees' },
    { route: '/internal-audit', icon: 'fa-check-circle', key: 'internalAudit' },
    { route: '/risks', icon: 'fa-exclamation-triangle', key: 'risks', text: 'المخاطر' },
    { route: '/compliance', icon: 'fa-shield-alt', key: 'compliance', text: 'الالتزام' },
    { route: '/consultations', icon: 'fa-briefcase', key: 'consultations' },
    { route: '/settings', icon: 'fa-cog', key: 'settings' }
  ];

  constructor(
    public translation: TranslationService,
    private router: Router
  ) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentRoute = event.url;
    });
    this.currentRoute = this.router.url;
  }

  isActive(route: string): boolean {
    return this.currentRoute === route || this.currentRoute.startsWith(route + '/');
  }
}
