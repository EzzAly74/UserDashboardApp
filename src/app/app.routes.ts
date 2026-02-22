import { Routes } from '@angular/router';
import { UserListComponent } from './features/components/user-list/user-list.component';
import { NotFoundComponent } from './shared/components/not-found/not-found.component';
import { UserPostsComponent } from './features/components/user-posts/user-posts.component';
import { AuthComponent } from './core/components/auth/auth.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  { path: 'home', redirectTo: 'users', pathMatch: 'full' },
  { path: 'users', component: UserListComponent },
  {
    path: 'users/:id/posts',
    component: UserPostsComponent,
    canActivate: [authGuard],
  },
  { path: 'auth', component: AuthComponent },
  { path: '**', component: NotFoundComponent },
];
