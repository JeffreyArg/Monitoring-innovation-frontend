import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { BrandsService } from '../../../../core/services/brands.service';
import { LocalitiesService } from '../../../../core/services/localities.service';
import { VehiclesService } from '../../../../core/services/vehicles.service';

@Component({
  selector: 'app-vehicles-form',
  standalone: false,
  templateUrl: './vehicles-form.component.html',
  styleUrls: ['./vehicles-form.component.scss'],
})
export class VehiclesFormComponent implements OnInit {
  formVehicles!: FormGroup;

  brands: Array<{ id:number; name:string }> = [];
  localities: Array<{ id:number; name:string }> = [];
  vehicles: Array<any> = [];

  constructor(
    private fb: FormBuilder,
    private brandsSvc: BrandsService,
    private localitiesSvc: LocalitiesService,
    private vehiclesSvc: VehiclesService
  ) {
    // <- ahora sí el fb ya está inyectado
    this.formVehicles = this.fb.group({
      brand_id: ['', Validators.required],
      locality_id: ['', Validators.required],
      applicant_name: ['', [Validators.required, Validators.minLength(2)]],
    });
  }

  ngOnInit(): void {
    this.brandsSvc.list({ size:100 }).subscribe(r => this.brands = r.items ?? r);
    this.localitiesSvc.list({ size:100 }).subscribe(r => this.localities = r.items ?? r);
    this.refreshTable();
  }

  refreshTable(): void {
    this.vehiclesSvc.list({ page:1, size:10 }).subscribe(r => {
      this.vehicles = r.items ?? r;
    });
  }

  onNew(): void {
    this.formVehicles.reset();
  }

  onSubmit(): void {
    if (this.formVehicles.invalid) return;
    this.vehiclesSvc.create(this.formVehicles.value).subscribe(() => {
      this.formVehicles.reset();
      this.refreshTable();
    });
  }

  onEdit(v: any): void {
    this.formVehicles.patchValue({
      brand_id: v.brand_id,
      locality_id: v.locality_id,
      applicant_name: v.applicant_name
    });
  }

  onDelete(v:any): void {
    this.vehiclesSvc.remove(v.id).subscribe(() => this.refreshTable());
  }

  getBrandName(id:number){ return this.brands.find(b => b.id === id)?.name ?? '—'; }
  getLocalityName(id:number){ return this.localities.find(l => l.id === id)?.name ?? '—'; }
}
