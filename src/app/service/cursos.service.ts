import { Injectable } from '@angular/core';
export interface Curso {
  id: number;
  nombre: string;
  duracion: number;
  nivel: 'Básico' | 'Intermedio' | 'Avanzado';
  estado: 'Activo' | 'Inactivo';
}
@Injectable({
  providedIn: 'root'
})
export class CursosService { 
  private curso : Curso[]=[];

  agregar(curso: Curso): void {
    this.curso.push(curso);
  }
  getCursos(){
    return this.curso;
  }
  eliminar(index: number): void {
    this.curso.splice(index, 1);
  }
  cambiarEstado(id: number) {
    let curso = this.curso.find(curso => curso.id === id);

    if (curso) {
      if (curso.estado === 'Activo') {
        curso.estado = 'Inactivo';
      } else {
        curso.estado = 'Activo';
      }
    }
  }
}
