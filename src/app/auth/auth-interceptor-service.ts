import { inject, Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';
import { take, switchMap } from 'rxjs/operators';
import { AuthService } from './auth-service';

@Injectable()
export class AuthInterceptorService implements HttpInterceptor {
  private authService = inject(AuthService);

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    return this.authService.usuario.pipe(
      take(1),
      switchMap((user) => {
        if (!user || !user.token) {
          return next.handle(req);
        }
        const modifiedReq = req.clone({
          params: req.params.set('auth', user.token),
        });
        return next.handle(modifiedReq);
      })
    );
  }
}
