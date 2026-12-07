import { Component, Input } from '@angular/core';
import { Notification } from '../../models/notification';
import { TimeagoPipe } from '../../../../core/pipes/timeago-pipe';

@Component({
  selector: 'app-notification-card',
  imports: [TimeagoPipe],
  templateUrl: './notification-card.html',
  styleUrl: './notification-card.css',
})
export class NotificationCard {
  @Input({required:true}) notification!:Notification;
}
