import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Faceregistration } from './faceregistration';

describe('Faceregistration', () => {
  let component: Faceregistration;
  let fixture: ComponentFixture<Faceregistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Faceregistration],
    }).compileComponents();

    fixture = TestBed.createComponent(Faceregistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
