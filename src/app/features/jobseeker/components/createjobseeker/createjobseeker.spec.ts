import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Createjobseeker } from './createjobseeker';

describe('Createjobseeker', () => {
  let component: Createjobseeker;
  let fixture: ComponentFixture<Createjobseeker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Createjobseeker],
    }).compileComponents();

    fixture = TestBed.createComponent(Createjobseeker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
