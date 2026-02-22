import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  loading = signal(false);

  startLoading() {
    this.loading.set(true);
  }
  stopLoading() {
    this.loading.set(false);
  }
}
