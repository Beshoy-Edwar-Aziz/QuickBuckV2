import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Jobfeed } from './jobfeed';

describe('Jobfeed', () => {
  let component: Jobfeed;
  let fixture: ComponentFixture<Jobfeed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jobfeed],
    }).compileComponents();

    fixture = TestBed.createComponent(Jobfeed);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
