import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<any> {
    return this.http.get('https://jsonplaceholder.typicode.com/users');
  }
  getUserById(userId: string): Observable<any> {
    return this.http.get(
      `https://jsonplaceholder.typicode.com/users/${userId}`,
    );
  }
  getUserPosts(userId: string): Observable<any> {
    return this.http.get(
      `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
    );
  }
}
