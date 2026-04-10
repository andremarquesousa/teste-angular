import { Component, ViewChild } from '@angular/core';
import { VehicleFormComponent } from './components/vehicle-form/vehicle-form';
import { VehicleListComponent } from './components/vehicle-list/vehicle-list';

@Component({
  selector: 'app-root',
  imports: [VehicleFormComponent, VehicleListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  @ViewChild(VehicleListComponent) private vehicleList?: VehicleListComponent;

  onVehicleSaved() {
    this.vehicleList?.load();
  }
}
