import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cajatexto } from './cajatexto';

describe('Cajatexto', () => {
  let component: Cajatexto;
  let fixture: ComponentFixture<Cajatexto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Cajatexto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cajatexto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
