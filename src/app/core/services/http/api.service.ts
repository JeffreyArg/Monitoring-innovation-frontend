import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private prefix = environment.apiUrl;

  constructor(private http: HttpClient) {}

  get<T>(url: string, params?: any) {
    return this.http.get<T>(`${this.prefix}${url}`, { params });
  }

  post<T>(url: string, body: any) {
    return this.http.post<T>(`${this.prefix}${url}`, body);
  }

  patch<T>(url: string, body: any) {
    return this.http.patch<T>(`${this.prefix}${url}`, body);
  }

  delete<T = void>(url: string): Observable<T> {
    return this.http.delete(`${this.prefix}${url}`, { observe: 'response' })
      .pipe(map(() => undefined as T));
  }
}
