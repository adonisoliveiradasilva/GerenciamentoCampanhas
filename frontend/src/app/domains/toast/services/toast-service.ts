import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { IToast, ToastType } from '../modal/toast.model';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private toastsSubject = new BehaviorSubject<IToast[]>([]);
  public toasts$: Observable<IToast[]> = this.toastsSubject.asObservable();
  private lastGlobalErrorTimestamp = 0;

  constructor() {}

  public show(type: ToastType, message: string, duration: number = 4000, isGlobalInterceptor: boolean = false): void {
    const cleanMessage = message?.trim();
    if (!cleanMessage) return;

    const now = Date.now();

    if (isGlobalInterceptor && type === 'error') {
      this.lastGlobalErrorTimestamp = now;
    } else if (!isGlobalInterceptor && type === 'error' && now - this.lastGlobalErrorTimestamp < 500) {
      // Suprime o toast secundário do componente quando o interceptor global já exibiu erro de rede/servidor
      return;
    }

    const currentToasts = this.toastsSubject.value;

    if (currentToasts.some((t) => t.type === type && t.message === cleanMessage)) {
      return;
    }

    const id = Math.random().toString(36).substring(2, 9);
    const newToast: IToast = { id, type, message: cleanMessage };

    this.toastsSubject.next([...currentToasts, newToast]);

    if (duration > 0) {
      setTimeout(() => {
        this.remove(id);
      }, duration);
    }
  }

  public remove(id: string): void {
    const filteredToasts = this.toastsSubject.value.filter((toast) => toast.id !== id);
    this.toastsSubject.next(filteredToasts);
  }

  public extractErrorMessage(
    error: unknown,
    fallback: string = 'Não foi possível concluir a operação. Tente novamente.'
  ): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'Não foi possível conectar ao servidor. Verifique sua conexão.';
      }

      const body = error.error;

      if (typeof body === 'string' && body.trim().length > 0 && body.length < 300) {
        return body.trim();
      }

      if (body && typeof body === 'object') {
        if (typeof body.erro === 'string' && body.erro.trim()) {
          return body.erro.trim();
        }
        if (typeof body.message === 'string' && body.message.trim()) {
          return body.message.trim();
        }
        if (typeof body.mensagem === 'string' && body.mensagem.trim()) {
          return body.mensagem.trim();
        }
        if (typeof body.detail === 'string' && body.detail.trim()) {
          return body.detail.trim();
        }

        if (body.errors && typeof body.errors === 'object') {
          const firstKey = Object.keys(body.errors)[0];
          const firstFieldErrors = firstKey ? body.errors[firstKey] : null;
          if (Array.isArray(firstFieldErrors) && firstFieldErrors.length > 0) {
            return String(firstFieldErrors[0]);
          }
        }

        if (typeof body.title === 'string' && body.title.trim()) {
          return body.title.trim();
        }
      }
    }

    if (error instanceof Error && error.message) {
      return error.message;
    }

    return fallback;
  }
}