import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

interface StaticUser {
  username: string;
  password: string;
  userType: 'msahim' | 'mwazaf';
  name: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  errorMessage = '';

  // Static users: 2 msahim (shareholders) and 2 mwazaf (employees)
  private staticUsers: StaticUser[] = [
    {
      username: 'msahim1',
      password: 'msahim123',
      userType: 'msahim',
      name: 'مساهم 1'
    },
    {
      username: 'msahim2',
      password: 'msahim123',
      userType: 'msahim',
      name: 'مساهم 2'
    },
    {
      username: 'mwazaf1',
      password: 'mwazaf123',
      userType: 'mwazaf',
      name: 'موظف 1'
    },
    {
      username: 'mwazaf2',
      password: 'mwazaf123',
      userType: 'mwazaf',
      name: 'موظف 2'
    }
  ];

  constructor(
    private router: Router,
    private fb: FormBuilder
  ) {
    this.loginForm = this.fb.group({
      userType: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngOnInit() {
    // Check if user is already logged in
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      this.router.navigate(['/home']);
    }
  }

  onSubmit() {
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.errorMessage = 'يرجى ملء جميع الحقول';
      return;
    }

    const formValue = this.loginForm.value;

    // Find user in static users list
    const user = this.staticUsers.find(
      u => u.username === formValue.username && 
           u.password === formValue.password && 
           u.userType === formValue.userType
    );

    if (user) {
      // Store user info in localStorage
      localStorage.setItem('currentUser', JSON.stringify({
        username: user.username,
        userType: user.userType,
        name: user.name
      }));

      // Navigate to home
      this.router.navigate(['/home']);
    } else {
      this.errorMessage = 'اسم المستخدم أو كلمة المرور غير صحيحة';
    }
  }

  get f() {
    return this.loginForm.controls;
  }
}
