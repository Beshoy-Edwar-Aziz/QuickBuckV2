import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobseekerLayout } from './jobseeker-layout';

describe('JobseekerLayout', () => {
  let component: JobseekerLayout;
  let fixture: ComponentFixture<JobseekerLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobseekerLayout],
    }).compileComponents();

    fixture = TestBed.createComponent(JobseekerLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
