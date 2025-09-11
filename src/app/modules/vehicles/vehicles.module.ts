import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehiclesRoutingModule } from './vehicles-routing.module';
import { VehiclesFormComponent } from './components/vehicles-form/vehicles-form/vehicles-form.component';


@NgModule({
  declarations: [
    VehiclesFormComponent
  ],
  imports: [
    CommonModule,
    VehiclesRoutingModule
  ]
})
export class VehiclesModule { }
