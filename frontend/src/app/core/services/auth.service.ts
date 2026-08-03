import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest } from '../models/auth.model';

const TOKEN_KEY = 'vnr_token';
const USERNAME_KEY = 'vnr_username';
const ROLE_KEY = 'vnr_role';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenSignal = signal<string | null>(this.lireStockage(TOKEN_KEY));
  private readonly usernameSignal = signal<string | null>(this.lireStockage(USERNAME_KEY));
  private readonly roleSignal = signal<string | null>(this.lireStockage(ROLE_KEY));

  readonly estConnecte = computed(() => this.tokenSignal() !== null);
  readonly username = computed(() => this.usernameSignal());
  readonly role = computed(() => this.roleSignal());

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router,
  ) {}

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, request).pipe(
      tap((reponse) => {
        this.stocker(TOKEN_KEY, reponse.token);
        this.stocker(USERNAME_KEY, reponse.username);
        this.stocker(ROLE_KEY, reponse.role);
        this.tokenSignal.set(reponse.token);
        this.usernameSignal.set(reponse.username);
        this.roleSignal.set(reponse.role);
      }),
    );
  }

  logout(): void {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USERNAME_KEY);
    sessionStorage.removeItem(ROLE_KEY);
    this.tokenSignal.set(null);
    this.usernameSignal.set(null);
    this.roleSignal.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return this.tokenSignal();
  }

  private stocker(cle: string, valeur: string): void {
    sessionStorage.setItem(cle, valeur);
  }

  private lireStockage(cle: string): string | null {
    if (typeof sessionStorage === 'undefined') {
      return null;
    }
    return sessionStorage.getItem(cle);
  }
}
