import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobproviderLayout } from './jobprovider-layout';

describe('JobproviderLayout', () => {
  let component: JobproviderLayout;
  let fixture: ComponentFixture<JobproviderLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobproviderLayout],
    }).compileComponents();

    fixture = TestBed.createComponent(JobproviderLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
