import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Liveattendance } from './liveattendance';

describe('Liveattendance', () => {
  let component: Liveattendance;
  let fixture: ComponentFixture<Liveattendance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Liveattendance],
    }).compileComponents();

    fixture = TestBed.createComponent(Liveattendance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
