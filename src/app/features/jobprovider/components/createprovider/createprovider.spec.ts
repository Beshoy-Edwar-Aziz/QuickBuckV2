import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Createprovider } from './createprovider';

describe('Createprovider', () => {
  let component: Createprovider;
  let fixture: ComponentFixture<Createprovider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Createprovider],
    }).compileComponents();

    fixture = TestBed.createComponent(Createprovider);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
