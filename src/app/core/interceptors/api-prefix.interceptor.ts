import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable()
export class ApiPrefixInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (/^https?:\/\//i.test(req.url)) {
      return next.handle(req);
    }
    const cleanBase = environment.apiUrl.replace(/\/+$/, '');
    const cleanUrl = req.url.replace(/^\/+/, '');

    const apiReq = req.clone({
      url: `${cleanBase}/${cleanUrl}`
    });

    return next.handle(apiReq);
  }
}
