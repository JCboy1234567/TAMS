import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Scholarmanagement } from './scholarmanagement';

describe('Scholarmanagement', () => {
  let component: Scholarmanagement;
  let fixture: ComponentFixture<Scholarmanagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Scholarmanagement],
    }).compileComponents();

    fixture = TestBed.createComponent(Scholarmanagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
