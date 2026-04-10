import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehicleService } from '../../services/vehicle.service';
import { Vehicle } from '../../models/vehicle.model';

@Component({
  selector: 'app-vehicle-list',
  standalone: true,
  imports: [CommonModule],
  styleUrls: ['./vehicle-list.scss'],
  templateUrl: './vehicle-list.html'
})
export class VehicleListComponent implements OnInit {
  vehicles: Vehicle[] = [];
  loadError = '';

  constructor(private service: VehicleService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loadError = '';
    this.service.getAll().subscribe({
      next: data => {
        this.vehicles = data;
      },
      error: () => {
        this.loadError = 'Não foi possível carregar a lista de veículos.';
      }
    });
  }

  delete(id?: string) {
    if (!id) return;
    this.service.delete(id).subscribe(() => this.load());
  }
}