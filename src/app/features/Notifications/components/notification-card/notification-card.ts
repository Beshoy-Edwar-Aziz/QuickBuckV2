import { Component, DestroyRef, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { Notification } from '../../models/notification';
import { TimeagoPipe } from '../../../../core/pipes/timeago-pipe';
import { Notificationservice } from '../../services/notificationservice';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-notification-card',
  imports: [TimeagoPipe],
  templateUrl: './notification-card.html',
  styleUrl: './notification-card.css',
})
export class NotificationCard  {
  @Input({required:true}) notification!:Notification|undefined;
  @Output() deleteNotification = new EventEmitter<string>();
  selectNotification(){
    this.deleteNotification.emit(this.notification?._id);
  }
}
