import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotificationSide } from './notification-side';

describe('NotificationSide', () => {
  let component: NotificationSide;
  let fixture: ComponentFixture<NotificationSide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificationSide],
    }).compileComponents();

    fixture = TestBed.createComponent(NotificationSide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
