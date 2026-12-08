import { Component, EventEmitter, Input, OnInit, Output, signal, WritableSignal } from '@angular/core';
import { Notification } from '../../models/notification';
import { TimeagoPipe } from '../../../../core/pipes/timeago-pipe';

@Component({
  selector: 'app-notification-side',
  imports: [TimeagoPipe],
  templateUrl: './notification-side.html',
  styleUrl: './notification-side.css',
})
export class NotificationSide implements OnInit{
  @Input({required:true}) notification!:Notification;
  @Output() selectNotification = new EventEmitter<Notification>();
  date = signal(0);
  today = signal(0);
  ngOnInit(): void {
    this.date.set(new Date(Date.now()).getDay());
    this.today.set(new Date(this.notification.createdAt).getDay())
  }
  openNotification(){
    this.selectNotification.emit(this.notification);
  }
}
