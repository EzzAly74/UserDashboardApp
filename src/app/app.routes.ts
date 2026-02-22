import { Routes } from '@angular/router';
import { UserListComponent } from './features/components/user-list/user-list.component';
import { NotFoundComponent } from './shared/components/not-found/not-found.component';
import { UserPostsComponent } from './features/components/user-posts/user-posts.component';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  { path: 'home', redirectTo: 'users', pathMatch: 'full' },
  { path: 'users', component: UserListComponent },
  { path: 'users/:id/posts', component: UserPostsComponent },
  { path: '**', component: NotFoundComponent },
];
