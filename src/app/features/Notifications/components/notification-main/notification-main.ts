import { Component, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { NotificationCard } from '../notification-card/notification-card';
import { NotificationSide } from '../notification-side/notification-side';
import { Notificationservice } from '../../services/notificationservice';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Notification } from '../../models/notification';

@Component({
  selector: 'app-notification-main',
  imports: [NotificationCard,NotificationSide],
  templateUrl: './notification-main.html',
  styleUrl: './notification-main.css',
})
export class NotificationMain implements OnInit {
  private readonly notificationService = inject(Notificationservice);
  private destroy = inject(DestroyRef);
  notifications:WritableSignal<Notification[]> = signal([]);
  notification:WritableSignal<Notification> =signal({} as Notification);
  ngOnInit(): void {
    console.log(new Date(Date.now()).getDay());
    this.notificationService.getNotifications()
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        this.notifications.set(res.notification);
        this.notification.set(res.notification[0]);
        console.log(res);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
}
