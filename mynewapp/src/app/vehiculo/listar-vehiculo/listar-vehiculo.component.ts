import { Component, OnInit } from '@angular/core';
import { Vehiculo } from '../vehiculo';
import { VehiculoService } from '../vehiculo.service';

@Component({
  selector: 'app-listar-vehiculo',
  templateUrl: './listar-vehiculo.component.html',
  styleUrl: './listar-vehiculo.component.css'
})
export class ListarVehiculoComponent implements OnInit {
  vehiculos: Vehiculo[] = [];

  constructor(private vehiculoService: VehiculoService) { }

  ngOnInit(): void {
    this.getVehiculos();
  }

  getVehiculos(): void {
    this.vehiculoService.getVehiculos().subscribe(
      (vehiculos) => {
        this.vehiculos = vehiculos;
      },
      (error) => {
        console.error('Error al obtener los vehículos:', error);
      }
    );
  }

  getMarcasUnicas(): string[] {
    const marcas = this.vehiculos.map(v => v.marca);
    return [...new Set(marcas)];
  }

  contarPorMarca(marca: string): number {
    return this.vehiculos.filter(v => v.marca === marca).length;
  }
}
