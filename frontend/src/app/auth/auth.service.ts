import { computed, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, tap } from 'rxjs/operators';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

type User = { id: number, email: string, role: 'user' | 'agent' | 'admin' };

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Initialize signals from localStorage (with proper null checks)

  private apiUrl = environment.apiUrl;

  public token = signal<string | null>(
    typeof window !== 'undefined' ? localStorage.getItem('token') : null
  );
  
  user = signal<User | null>(
    typeof window !== 'undefined' && localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user')!)
      : null
  );

  isAdmin = computed(() => this.user()?.role === 'admin');
  isAgent = computed(() => this.user()?.role === 'agent');
  isUser = computed(() => this.user()?.role === 'user');


  constructor(private http: HttpClient) {}

  login(creds: { email: string, password: string }): Observable<{ token: string, user: User }> {
    return this.http.post<{ token: string, user: User }>(`${this.apiUrl}/login`, creds).pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        this.token.set(res.token);
        this.user.set(res.user);
      }),
      catchError((error) => {
        console.error('Login error:', error);
        return throwError(() => new Error(error.error?.message || 'Login failed. Please try again.'));
      })

    );
  }

  logout(): Observable<any> {
    const headers = { Authorization: `Bearer ${this.token()}` };
    return this.http.post(`${this.apiUrl}/logout`, {}, { headers }).pipe(
      tap(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.token.set(null);
        this.user.set(null);
      })
    );
  }

  getToken(): string | null {
    return this.token();
  }

  isAuthenticated(): boolean {
    return !!this.token();
  }

  getCsrfCookie(): Observable<any> {
    return this.http.get(`${this.apiUrl}/sanctum/csrf-cookie`, { withCredentials: true });
  }
}