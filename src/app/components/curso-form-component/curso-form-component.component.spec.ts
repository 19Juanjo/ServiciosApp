import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CursoFormComponentComponent } from './curso-form-component.component';

describe('CursoFormComponentComponent', () => {
  let component: CursoFormComponentComponent;
  let fixture: ComponentFixture<CursoFormComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CursoFormComponentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CursoFormComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
