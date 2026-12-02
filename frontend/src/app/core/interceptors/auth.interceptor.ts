import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../../domains/toast/services/toast-service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('auth_token');
  const toastService = inject(ToastService);
  const router = inject(Router);

  const authReq = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      })
    : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      const isAuthEndpoint =
        req.url.includes('/auth/login') ||
        req.url.includes('/auth/forgot-password') ||
        req.url.includes('/auth/reset-password');

      if (error.status === 0) {
        toastService.show(
          'error',
          'Não foi possível conectar ao servidor. Verifique sua internet ou se a API está em execução.',
          5000,
          true
        );
      } else if (error.status === 401 && !isAuthEndpoint) {
        localStorage.removeItem('auth_token');
        toastService.show(
          'warning',
          'Sua sessão expirou. Faça login novamente para continuar.',
          4500,
          true
        );
        router.navigate(['/login']);
      } else if (error.status === 403) {
        toastService.show(
          'error',
          'Você não tem permissão para realizar esta ação.',
          4500,
          true
        );
      } else if (error.status >= 500) {
        const serverMsg = toastService.extractErrorMessage(
          error,
          'Ocorreu um erro interno no servidor. Tente novamente em instantes.'
        );
        toastService.show('error', serverMsg, 5000, true);
      }

      return throwError(() => error);
    })
  );
};