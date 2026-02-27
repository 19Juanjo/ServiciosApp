import { Component, OnInit } from '@angular/core';
import { Curso, CursosService } from '../../service/cursos.service';

@Component({
  selector: 'app-curso-list-component',
  templateUrl: './curso-list-component.component.html',
  styleUrl: './curso-list-component.component.scss'
})
export class CursoListComponentComponent implements OnInit{
  constructor(private cursosService : CursosService){}
  
  cursos: Curso[]=[];

  ngOnInit(): void {
    this.cursos = this.cursosService.getCursos();
  }
  eliminar(index: number){
    this.cursosService.eliminar(index);
  }
  cambiarEstado(id: number) {
    this.cursosService.cambiarEstado(id);
  }
}
