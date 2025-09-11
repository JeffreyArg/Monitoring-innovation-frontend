import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './http/api.service';
import { Brand, CreateBrandDto, UpdateBrandDto } from '../../shared/models/brand.model';
import { ListResponse } from '../../shared/models/pagination.model';

@Injectable({ providedIn: 'root' })
export class BrandsService {
  private base = '/brands';
  constructor(private api: ApiService) { }

  list(params?: { page?: number; size?: number; name?: string }): Observable<ListResponse<Brand>> {
    return this.api.get(this.base, params);
  }
  get(id: number): Observable<Brand> { return this.api.get(`${this.base}/${id}`); }
  create(dto: CreateBrandDto): Observable<Brand> { return this.api.post(this.base, dto); }
  update(id: number, dto: UpdateBrandDto): Observable<Brand> { return this.api.patch(`${this.base}/${id}`, dto); }
  remove(id: number): Observable<void> { return this.api.delete(`${this.base}/${id}`); }
}
