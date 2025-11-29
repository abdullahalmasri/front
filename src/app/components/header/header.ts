import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { TranslationService } from '../../services/translation';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  constructor(
    public translation: TranslationService,
    private router: Router
  ) {}

  logout() {
    // Remove user from localStorage
    localStorage.removeItem('currentUser');
    
    // Navigate to login page
    this.router.navigate(['/login']);
  }
}
