import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VehiclesFormComponent } from './components/vehicles-form/vehicles-form.component';

const routes: Routes = [
  { path: '', component: VehiclesFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VehiclesRoutingModule {}
