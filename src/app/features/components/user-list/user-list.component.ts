import { Component, inject, OnInit } from '@angular/core';
import { UserCardComponent } from '../../../shared/components/user-card/user-card.component';
import { CommonModule } from '@angular/common';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { UserService } from '../../../core/services/user.service';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-user-list',
  imports: [CommonModule, UserCardComponent, EmptyStateComponent, ButtonModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent implements OnInit {
  private readonly userService = inject(UserService);
  users: any[] = [];

  ngOnInit() {
    this.getAllUsers();
  }

  getAllUsers() {
    this.userService.getAllUsers().subscribe({
      next: (res) => {
        console.log(res);
        this.users = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
