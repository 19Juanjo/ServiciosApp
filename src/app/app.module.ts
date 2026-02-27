import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { CursoFormComponentComponent } from './components/curso-form-component/curso-form-component.component';
import { CursoListComponentComponent } from './components/curso-list-component/curso-list-component.component';

@NgModule({
  declarations: [
    AppComponent,
    CursoFormComponentComponent,
    CursoListComponentComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
