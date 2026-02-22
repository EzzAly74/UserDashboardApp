import { Component, inject, Input } from '@angular/core';
import { User } from '../../models/user.model';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { Router } from '@angular/router';
@Component({
  selector: 'app-user-card',
  imports: [CardModule, ButtonModule],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss',
})
export class UserCardComponent {
  private readonly router = inject(Router);
  isLoggedIn = localStorage.getItem('isLoggedIn');

  @Input() userData: User | null = {
    id: ' ',
    avatar: '',
    name: '',
    email: '',
    company: {
      name: '',
      catchPhrase: '',
      bs: '',
    },
  };

  navigateTo(userId: string | undefined) {
    if (userId) {
      if (this.isLoggedIn == 'true') {
        this.router.navigate(['/users', userId, 'posts']);
      } else {
        this.router.navigate(['/auth']);
      }
    }
  }
}
