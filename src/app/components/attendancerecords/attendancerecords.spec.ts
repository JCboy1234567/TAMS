import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Attendancerecords } from './attendancerecords';

describe('Attendancerecords', () => {
  let component: Attendancerecords;
  let fixture: ComponentFixture<Attendancerecords>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Attendancerecords],
    }).compileComponents();

    fixture = TestBed.createComponent(Attendancerecords);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
