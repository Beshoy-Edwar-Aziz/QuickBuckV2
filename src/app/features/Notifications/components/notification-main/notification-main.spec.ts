import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotificationMain } from './notification-main';

describe('NotificationMain', () => {
  let component: NotificationMain;
  let fixture: ComponentFixture<NotificationMain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificationMain],
    }).compileComponents();

    fixture = TestBed.createComponent(NotificationMain);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
