import { Component, computed, DestroyRef, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { Chatservice } from '../../services/chatservice';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { InboxInterface } from '../../models/chatmessage';
import { DatePipe } from '@angular/common';
import { Conversation } from '../conversation/conversation';
import { AuthService } from '../../../../core/auth/services/authservice';
@Component({
  selector: 'app-inbox',
  imports: [DatePipe,Conversation],
  templateUrl: './inbox.html',
  styleUrl: './inbox.css',
})
export class Inbox implements OnInit,OnDestroy {
  private readonly chatService = inject(Chatservice);
  private readonly authService = inject(AuthService);
  private destroy = inject(DestroyRef);
  data:WritableSignal<InboxInterface[]> = signal([] as InboxInterface[]);
  openChatBox = signal(false);
  conversationId = signal('');
  userInfo = signal({} as any);
  unreadCount = computed(()=>this.chatService.unreadCount());
  getInbox(){
    this.chatService.getInbox()
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        console.log(res)
        this.data.set(res);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  openChat(convId:string,userInfo:any){
    this.conversationId.set(convId);
    this.userInfo.set(userInfo);
    this.chatService.readMessage(convId)
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        console.log(res);
        this.chatService.refreshUnread();
      },
      error:(err)=>{
        console.log(err);
      }
    })
    this.openChatBox.set(false);
    setTimeout(()=>{
    this.openChatBox.set(true);

    },2);
  }
  closeChat(event:string=''){
    this.openChatBox.set(false);
  }
  checkRole(){
    return this.authService.checkRole();
  }
  ngOnInit(): void {
    this.getInbox();
  }
  ngOnDestroy(): void {
    this.closeChat();
  }
}
