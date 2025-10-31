import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';

import { ListarVehiculoComponent } from './listar-vehiculo.component';
import { VehiculoService } from '../vehiculo.service';
import { Vehiculo } from '../vehiculo';

describe('ListarVehiculoComponent', () => {
  let component: ListarVehiculoComponent;
  let fixture: ComponentFixture<ListarVehiculoComponent>;
  let vehiculoService: VehiculoService;
  let debug: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListarVehiculoComponent],
      imports: [HttpClientTestingModule],
      providers: [VehiculoService]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ListarVehiculoComponent);
    component = fixture.componentInstance;
    vehiculoService = TestBed.inject(VehiculoService);
    debug = fixture.debugElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a table with 3 rows plus header', () => {
    // Crear listado de 3 vehículos de prueba
    const vehiculosPrueba: Vehiculo[] = [
      new Vehiculo(1, 'Renault', 'Kangoo', 'VU Express', 2017, 93272, 'Blanco', 'https://example.com/img1.jpg'),
      new Vehiculo(2, 'Chevrolet', 'Spark', 'Life', 2018, 55926, 'Plata', 'https://example.com/img2.jpg'),
      new Vehiculo(3, 'Nissan', 'March', 'Active Plus', 2019, 31298, 'Rojo', 'https://example.com/img3.jpg')
    ];

    // Hacer un mock del servicio para retornar los 3 vehículos
    spyOn(vehiculoService, 'getVehiculos').and.returnValue(of(vehiculosPrueba));

    // Inicializar el componente
    fixture.detectChanges();

    // Verificar que se llamó al servicio
    expect(vehiculoService.getVehiculos).toHaveBeenCalled();

    // Verificar que el componente tiene los 3 vehículos
    expect(component.vehiculos.length).toBe(3);

    // Obtener la tabla del DOM
    const tabla = debug.query(By.css('table'));
    expect(tabla).toBeTruthy();

    // Verificar que existe el encabezado (thead)
    const thead = debug.query(By.css('thead'));
    expect(thead).toBeTruthy();

    // Verificar que el encabezado tiene una fila
    const headerRows = debug.queryAll(By.css('thead tr'));
    expect(headerRows.length).toBe(1);

    // Verificar que hay 3 filas en el tbody (las filas de datos)
    const dataRows = debug.queryAll(By.css('tbody tr'));
    expect(dataRows.length).toBe(3);

    // Verificar el contenido de la primera fila
    const firstRowCells = dataRows[0].queryAll(By.css('td'));
    expect(firstRowCells[0].nativeElement.textContent.trim()).toBe('1');
    expect(firstRowCells[1].nativeElement.textContent.trim()).toBe('Renault');
    expect(firstRowCells[2].nativeElement.textContent.trim()).toBe('Kangoo');
    expect(firstRowCells[3].nativeElement.textContent.trim()).toBe('2017');
  });
});
