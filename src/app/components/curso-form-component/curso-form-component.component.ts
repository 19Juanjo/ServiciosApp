import { Component } from '@angular/core';
import { Curso, CursosService } from '../../service/cursos.service';

@Component({
  selector: 'app-curso-form-component',
  templateUrl: './curso-form-component.component.html',
  styleUrl: './curso-form-component.component.scss'
})
export class CursoFormComponentComponent {
  nombre = '';
  duracion = 0;
  nivel: 'Básico' | 'Intermedio' | 'Avanzado' = "Básico";

  constructor(private cursosService: CursosService) {}

  agregarCurso(): void {
    if (!this.nombre || this.duracion <= 0) 
      return;

    const CursoNuevo: Curso = {
      id: Date.now(),
      nombre: this.nombre,
      duracion: this.duracion,
      nivel: this.nivel,
      estado: 'Activo'
    };

    this.cursosService.agregar(CursoNuevo);

    this.nombre = '';
    this.duracion = 0;
    this.nivel = 'Básico';
  }
}
