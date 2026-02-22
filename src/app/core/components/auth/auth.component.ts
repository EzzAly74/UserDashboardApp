import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-auth',
  imports: [ButtonModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss',
})
export class AuthComponent {
  private readonly router = inject(Router);
  login() {
    localStorage.setItem('isLoggedIn', 'true');
    this.router.navigate(['/']);
  }
}
