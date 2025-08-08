import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamShiftForm } from './team-shift-form';

describe('TeamShiftForm', () => {
  let component: TeamShiftForm;
  let fixture: ComponentFixture<TeamShiftForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamShiftForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamShiftForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
