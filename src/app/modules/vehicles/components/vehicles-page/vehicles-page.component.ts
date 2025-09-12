// vehicles-page.component.ts
import { Component, OnInit } from '@angular/core';
import { BrandsService } from '../../../../core/services/brands.service';
import { LocalitiesService } from '../../../../core/services/localities.service';
import { VehiclesService } from '../../../../core/services/vehicles.service';

@Component({
  selector: 'app-vehicles-page',
  standalone: false,
  templateUrl: './vehicles-page.component.html',
  styleUrls: ['./vehicles-page.component.scss'],
})
export class VehiclesPageComponent implements OnInit {
  brands: Array<{ id: number; name: string }> = [];
  localities: Array<{ id: number; name: string }> = [];
  vehicles: Array<any> = [];
  editing: any | null = null;

  brandMap: Record<number, string> = {};
  localityMap: Record<number, string> = {};

  constructor(
    private brandsSvc: BrandsService,
    private localitiesSvc: LocalitiesService,
    private vehiclesSvc: VehiclesService,
  ) {}

  ngOnInit(): void {
    this.brandsSvc.list({ size:100 }).subscribe(r => {
      this.brands = r.items ?? r;
      this.brandMap = Object.fromEntries(this.brands.map(b => [b.id, b.name]));
    });
    this.localitiesSvc.list({ size:100 }).subscribe(r => {
      this.localities = r.items ?? r;
      this.localityMap = Object.fromEntries(this.localities.map(l => [l.id, l.name]));
    });
    this.refreshTable();
  }

  refreshTable(): void {
    this.vehiclesSvc.list({ page:1, size:10 }).subscribe(r => {
      this.vehicles = r.items ?? r;
    });
  }

  handleSubmit(payload: { brand_id:number; locality_id:number; applicant_name:string }) {
    const op$ = this.editing
      ? this.vehiclesSvc.update(this.editing.id, payload)
      : this.vehiclesSvc.create(payload);

    op$.subscribe(() => {
      this.editing = null;
      this.refreshTable();
    });
  }

  handleReset(){ this.editing = null; }
  handleEdit(v:any){ this.editing = v; }
  handleDelete(v:any){ this.vehiclesSvc.remove(v.id).subscribe(() => this.refreshTable()); }
}
