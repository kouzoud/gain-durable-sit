import { HttpInterceptorFn, HttpErrorResponse, HttpEvent } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError, Observable } from 'rxjs';
import { AuthService } from './auth.service';

/** Simple Tailwind toast utility */
function showToast(message: string, type: 'error' | 'success' = 'error') {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.className = `
    fixed top-5 right-5 z-50 px-4 py-2 rounded-xl text-white shadow-lg
    transition-opacity duration-300
    ${type === 'error' ? 'bg-red-500' : 'bg-green-500'}
  `;
  document.body.appendChild(toast);

  // Fade out and remove
  setTimeout(() => {
    toast.classList.add('opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/** Angular 17 Functional HTTP Interceptor */
export const authInterceptor: HttpInterceptorFn = (
  req,
  next
): Observable<HttpEvent<unknown>> => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getToken();
  const clonedReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(clonedReq).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status >= 401 && err.status <= 599) {
        const msg =
          err.error?.message ||
          'Accès refusé. Vous n’êtes pas autorisé à effectuer cette action.';
        showToast(msg);
      }

      // Optionally handle network/server errors
      else if (err.status === 0) {
        showToast('Erreur de connexion au serveur.');
      }

      return throwError(() => err);
    })
  );
};
