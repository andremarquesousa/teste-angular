import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VehicleService } from '../../services/vehicle.service';
import { Vehicle } from '../../models/vehicle.model';

@Component({
  selector: 'app-vehicle-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  styleUrl: './vehicle-form.scss',
  templateUrl: './vehicle-form.html'
})
export class VehicleFormComponent {
  @Output() saved = new EventEmitter<void>();

  vehicle: Partial<Vehicle> = {};
  errorMessage = '';
  successMessage = '';

  constructor(private service: VehicleService) {}

  save() {
    this.errorMessage = '';
    this.successMessage = '';

    const payload: Vehicle = {
      placa: this.vehicle.placa ?? '',
      chassi: this.vehicle.chassi ?? '',
      renavam: this.vehicle.renavam ?? '',
      modelo: this.vehicle.modelo ?? '',
      marca: this.vehicle.marca ?? '',
      ano: Number(this.vehicle.ano)
    };

    const hasEmptyStringField = [
      payload.placa,
      payload.chassi,
      payload.renavam,
      payload.modelo,
      payload.marca
    ].some(value => value.trim() === '');

    if (hasEmptyStringField || !Number.isInteger(payload.ano) || payload.ano < 1886) {
      this.errorMessage = 'Preencha todos os campos obrigatórios corretamente.';
      return;
    }

    this.service.create(payload).subscribe({
      next: () => {
        this.vehicle = {};
        this.successMessage = 'Veículo cadastrado com sucesso!';
        this.saved.emit();
      },
      error: err => {
        this.errorMessage = err?.error?.message || 'Erro ao cadastrar veículo';
      }
    });
  }
}