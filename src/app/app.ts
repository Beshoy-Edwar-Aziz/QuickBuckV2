import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Chatservice } from './features/chat/services/chatservice';
import { AuthService as auth } from './core/auth/services/authservice';
import { NgxSpinnerComponent } from 'ngx-spinner';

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
  ngOnInit(): void {
    if(this.authService.isAuthenticated()){
    this.chatService.connect();
    this.chatService.unreadInit();
    this.authService.scheduleTimeOut();
    }
  }
}
