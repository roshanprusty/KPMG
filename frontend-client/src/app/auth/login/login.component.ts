import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  username = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  login() {

    this.loading = true;
    this.errorMessage = '';

    this.authService.login({
      username: this.username,
      password: this.password
    })
      .subscribe({
        next: (response: any) => {

          localStorage.setItem(
            'token',
            response.access
          );

          this.authService
            .getCurrentUser()
            .subscribe({
              next: (user: any) => {

                localStorage.setItem(
                  'role',
                  user.role
                );

                localStorage.setItem(
                  'username',
                  user.username
                );

                this.router.navigate(
                  ['/products']
                );
              }
            });
        },

        error: () => {

          this.loading = false;

          this.errorMessage =
            'Invalid username or password';
        }
      });
  }
}