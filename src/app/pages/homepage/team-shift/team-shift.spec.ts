import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamShift } from './team-shift';

describe('TeamShift', () => {
  let component: TeamShift;
  let fixture: ComponentFixture<TeamShift>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamShift]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamShift);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
