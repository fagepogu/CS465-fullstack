import { Inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { TripDataService } from './trip-data.service';

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripDataService: TripDataService
  ) {}

  getToken(): string {
    return this.storage.getItem('travlr-token') ?? '';
  }

  logout(): void {
    this.storage.removeItem('travlr-token');
  }

  private session(): (User & { exp: number; staff: boolean }) | null {
    try {
      const part = this.getToken().split('.')[1];
      if (!part) return null;
      const bytes = Uint8Array.from(atob(part.replace(/-/g, '+').replace(/_/g, '/')), char => char.charCodeAt(0));
      const payload = JSON.parse(new TextDecoder().decode(bytes));
      return payload.exp > Date.now() / 1000 ? payload : null;
    } catch {
      return null;
    }
  }

  isLoggedIn(): boolean {
    return this.session()?.staff === true;
  }

  getCurrentUser(): User {
    const session = this.session();
    return { email: session?.email ?? '', name: session?.name ?? '' };
  }

  login(user: User, password: string) {
    return this.tripDataService.login(user, password).pipe(map(({ token }) => {
      this.storage.setItem('travlr-token', token);
      if (this.isLoggedIn()) return true;
      this.logout();
      return false;
    }));
  }
}
