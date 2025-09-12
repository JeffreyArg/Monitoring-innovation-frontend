// app/core/services/vehicles.service.ts
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './http/api.service';
import { ListResponse } from '../../shared/models/pagination.model';
import { CreateVehicleDto, UpdateVehicleDto, Vehicle } from '../../shared/models/vehicle.model';

@Injectable({ providedIn: 'root' })
export class VehiclesService {
  private base = '/vehicles';
  constructor(private api: ApiService) {}

  list(params?: {
    page?:number;
    size?:number;
    brand_id?:number;
    locality_id?:number;
    applicant_name?:string
  }): Observable<ListResponse<Vehicle>> {
    return this.api.get(this.base, params);
  }
  get(id: number): Observable<Vehicle> {
    return this.api.get(`${this.base}/${id}`);
  }
  create(dto: CreateVehicleDto): Observable<Vehicle> {
     return this.api.post(this.base, dto);
    }
  update(id: number, dto: UpdateVehicleDto): Observable<Vehicle> {
    return this.api.patch(`${this.base}/${id}`, dto);
  }
  remove(id: number): Observable<void> {
    return this.api.delete(`${this.base}/${id}`);
  }
}
