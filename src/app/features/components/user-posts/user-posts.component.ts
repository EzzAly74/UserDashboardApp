import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Table } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { HttpClientModule } from '@angular/common/http';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { SelectModule } from 'primeng/select';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-user-posts',
  imports: [
    TableModule,
    TagModule,
    IconFieldModule,
    InputTextModule,
    InputIconModule,
    MultiSelectModule,
    SelectModule,
    HttpClientModule,
    CommonModule,
    EmptyStateComponent,
    ButtonModule,
  ],
  templateUrl: './user-posts.component.html',
  styleUrl: './user-posts.component.scss',
})
export class UserPostsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  userId: string | null = '';
  userName: string = '';
  postsData: any[] = [];

  ngOnInit() {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.userId = params.get('id');
      console.log('User ID:', this.userId);
    });

    this.getUserPosts();
    this.getUserDetails();
  }

  getUserPosts() {
    this.userService.getUserPosts(String(this.userId)).subscribe({
      next: (res) => {
        console.log(res);
        this.postsData = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getUserDetails() {
    this.userService.getUserById(String(this.userId)).subscribe({
      next: (res) => {
        console.log(res);
        this.userName = res.name;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  search(dataTable: Table, event: any) {
    console.log(event.target.value);

    dataTable.filterGlobal(event.target.value, 'contains');
  }
  backTo() {
    this.router.navigate(['/users']);
  }

  logout() {
    localStorage.setItem('isLoggedIn', 'false');
    this.router.navigate(['/users']);
  }
}
