import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehiclesRoutingModule } from './vehicles-routing.module';
import { VehiclesFormComponent } from './components/vehicles-form/vehicles-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { VehiclesTableComponent } from './components/vehicles-table/vehicles-table.component';
import { VehiclesPageComponent } from './components/vehicles-page/vehicles-page.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  declarations: [
    VehiclesFormComponent,
    VehiclesTableComponent,
    VehiclesPageComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    VehiclesRoutingModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatIconModule
    
  ]
})
export class VehiclesModule { }
