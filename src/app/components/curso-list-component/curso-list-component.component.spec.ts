import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CursoListComponentComponent } from './curso-list-component.component';

describe('CursoListComponentComponent', () => {
  let component: CursoListComponentComponent;
  let fixture: ComponentFixture<CursoListComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CursoListComponentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CursoListComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
