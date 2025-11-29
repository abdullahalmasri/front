import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // Check if user is logged in
  const currentUser = localStorage.getItem('currentUser');
  
  if (!currentUser) {
    // User is not logged in, redirect to login
    router.navigate(['/login']);
    return false;
  }
  
  // User is logged in, allow access
  return true;
};


