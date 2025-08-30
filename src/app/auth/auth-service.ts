import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, tap, throwError } from 'rxjs';
import { Usuario } from './usuario-model';

export interface AuthResponseData {
  kind: string;
  idToken: string;
  email: string;
  refreshToken: string;
  expiresIn: string;
  localId: string;
  registered?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  usuario = new BehaviorSubject<Usuario | undefined>(undefined);
  private API_KEY = signal('API_KEY');
  private http = inject(HttpClient);
  private router = inject(Router);

  mensagem = signal('');
  erro = signal(false);

  private tokenExpirationTimer: any;

  login(email: string, password: string) {
    return this.http
      .post<AuthResponseData>(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${this.API_KEY()}`,
        {
          email: email,
          password: password,
          returnSecureToken: true,
        }
      )
      .pipe(
        catchError(this.handleError.bind(this)),
        tap((resData) => {
          this.handleAuthentication(
            resData.email,
            resData.localId,
            resData.idToken,
            +resData.expiresIn
          );
          this.mensagem.set(
            `Bem vindo, ${
              resData.email.split('@')[0].charAt(0).toUpperCase() +
              resData.email.split('@')[0].slice(1)
            }!`
          );
        })
      );
  }

  logout() {
    this.mensagem.set('Logout realizado com sucesso!');
    this.usuario.next(undefined);
    this.router.navigate(['/auth']);
    if (this.tokenExpirationTimer) {
      clearTimeout(this.tokenExpirationTimer);
    }
    this.tokenExpirationTimer = null;
  }

  autoLogout(expirationDuration: number) {
    this.tokenExpirationTimer = setTimeout(() => {
      this.logout();
    }, expirationDuration);
  }

  private handleAuthentication(email: string, userId: string, token: string, expiresIn: number) {
    const expirationDate = new Date(new Date().getTime() + expiresIn * 1000);
    const user = new Usuario(email, userId, token, expirationDate);
    this.usuario.next(user);
    this.autoLogout(expiresIn * 1000);
  }

  private handleError(errorRes: HttpErrorResponse) {
    let mensagem = 'Erro ao efetuar login!';
    this.mensagem.set(mensagem);
    this.erro.set(true);
    if (!errorRes.error || !errorRes.error.error) {
      return throwError(mensagem);
    }
    switch (errorRes.error.error.message) {
      case 'EMAIL_NOT_FOUND':
        mensagem = 'Email não encontrado!';
        this.mensagem.set(mensagem);
        break;
      case 'INVALID_LOGIN_CREDENTIALS':
        mensagem = 'E-mail e/ou senha inválido(s)!';
        this.mensagem.set(mensagem);
        break;
      default:
        mensagem = 'Erro ao efetuar login!';
        this.mensagem.set(mensagem);
    }
    return throwError(mensagem);
  }

  reiniciarMensagem() {
    this.erro.set(false);
    this.mensagem.set('');
  }
}
