import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Chatservice } from './features/chat/services/chatservice';
import { AuthService as auth } from './core/auth/services/authservice';
import { NgxSpinnerComponent } from 'ngx-spinner';
import { Notificationservice } from './features/Notifications/services/notificationservice';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,NgxSpinnerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('QuickBuckv2');
  private readonly chatService = inject(Chatservice);
  private readonly authService = inject(auth);
  private readonly notificationService = inject(Notificationservice);
  ngOnInit(): void {
    if(this.authService.isAuthenticated()){
    this.chatService.connect();
    this.chatService.unreadInit();
    this.notificationService.refreshInit();
    this.authService.scheduleTimeOut();
    }
  }
}
