import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './http/api.service';
import { Locality } from '../../shared/models/locality.model';
import { ListResponse } from '../../shared/models/pagination.model';

@Injectable({ providedIn: 'root' })
export class LocalitiesService {
  private base = '/localities';
  constructor(private api: ApiService) {}

  list(params?: { page?:number; size?:number; name?:string }): Observable<ListResponse<Locality>> {
    return this.api.get(this.base, params);
  }
  get(id: number): Observable<Locality> { return this.api.get(`${this.base}/${id}`); }
}