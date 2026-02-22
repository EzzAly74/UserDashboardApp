import { Injectable, signal } from '@angular/core';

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
