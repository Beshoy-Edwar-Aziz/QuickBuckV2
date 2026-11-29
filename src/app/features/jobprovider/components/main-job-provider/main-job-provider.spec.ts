import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainJobProvider } from './main-job-provider';

describe('MainJobProvider', () => {
  let component: MainJobProvider;
  let fixture: ComponentFixture<MainJobProvider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainJobProvider],
    }).compileComponents();

    fixture = TestBed.createComponent(MainJobProvider);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
