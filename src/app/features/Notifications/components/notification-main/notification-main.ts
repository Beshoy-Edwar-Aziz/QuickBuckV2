import { Component, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { NotificationCard } from '../notification-card/notification-card';
import { NotificationSide } from '../notification-side/notification-side';
import { Notificationservice } from '../../services/notificationservice';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Notification } from '../../models/notification';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-notification-main',
  imports: [NotificationCard,NotificationSide],
  templateUrl: './notification-main.html',
  styleUrl: './notification-main.css',
})
export class NotificationMain implements OnInit {
  private readonly notificationService = inject(Notificationservice);
  private readonly toastrService = inject(ToastrService);
  private destroy = inject(DestroyRef);
  notifications:WritableSignal<Notification[]> = signal([]);
  notification:WritableSignal<Notification> =signal({} as Notification);
  assignNotificationToCard(notification:Notification){
    this.notification.set(notification);
    this.readNotification(notification._id);
  }
  deleteNotification(id:string){
    this.notificationService.deleteNotification(id)
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        this.toastrService.success(res.message,"Deleted Successfully");
        this.getNotifications();
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  readNotification(id:string){
     this.notificationService.readNotification(id)
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        this.notificationService.refreshInit();
      },
    })
  }
  getNotifications(){
this.notificationService.getNotifications()
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        this.notifications.set(res.notification);
        this.notification.set(res.notification[0]);
        this.readNotification(res.notification[0]._id)
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  ngOnInit(): void {
    console.log(new Date(Date.now()).getDay());
    this.getNotifications()
  }
}
