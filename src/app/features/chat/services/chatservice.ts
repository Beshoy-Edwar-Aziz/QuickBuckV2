import { HttpClient } from '@angular/common/http';
import { DestroyRef, inject, Injectable, OnDestroy, signal } from '@angular/core';
import { Observable } from 'rxjs';
import {io,Socket} from'socket.io-client'
import { AuthService } from '../../../core/auth/services/authservice';
import { ChatMessage } from '../models/chatmessage';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { jwtDecode } from 'jwt-decode';
import { env } from '../../../../enviroments/enviroments';
@Injectable({
  providedIn: 'root',
})
export class Chatservice implements OnDestroy {
  private readonly httpClient = inject(HttpClient);
  private readonly authService = inject(AuthService);
  private destroy = inject(DestroyRef);
  private socket!:Socket;
  baseUrl:string = env.base_url;
  conversationId = signal('');
  unreadCount = signal(0);
  createConversation(jobSeekerId:string,jobProviderId:string):Observable<any>{
      return this.httpClient.post(`${this.baseUrl}/message/createConv`,{
        jobSeekerId:jobSeekerId,
        jobProviderId:jobProviderId
      })
  }
  getMessageHistory(convId:string):Observable<any>{
    return this.httpClient.get(`${this.baseUrl}/message/getMessages/${convId}`);
  }
  connect(){
    const token = this.authService.getToken();
    if(this.socket?.connected) return;
    this.socket = io(`${this.baseUrl}`,{auth:{token}})
  }
  join(conversationId:string){
    return new Observable<void>((subscriber)=>{
      this.socket!.emit('join',conversationId,(res:any)=>{
        if(res?.error){
          subscriber.error(new Error(res?.error))
        }else{
          subscriber.next();
          subscriber.complete();
        }
      })
    })
  }
  notify():Observable<any>{
      return new Observable<any>((subscriber)=>{
        const handler = (notification:any)=>{subscriber.next(notification)};
        console.log(handler);
        this.socket!.on('Application Status Changed',handler);
        return ()=>this.socket!.off('Application Status Changed',handler);
      })
  }
  send(convId:string,text:string){
    this.socket!.emit('message',{convId,text});
  }
  onMessage():Observable<ChatMessage>{
    // this.socket.onAny((events,...args)=>{console.log(events,args)})
    return new Observable<ChatMessage>((subscriber)=>{
      const handler = (msg:ChatMessage)=>{subscriber.next(msg)};
      this.socket!.on('message',handler);
      return ()=>this.socket!.off('message',handler);
    })
  }
  getInbox():Observable<any>{
    return this.httpClient.get(`${this.baseUrl}/message/inbox`);
  }
  readMessage(convoId:string):Observable<any>{
    return this.httpClient.patch(`${this.baseUrl}/message/read/${convoId}`,{});
  }
  unreadInit(){
    this.refreshUnread();
    this.onMessage().subscribe({
      next:(m)=>{
        const decodeToken:any = jwtDecode(this.authService.getToken()!);
        const isOwner = m.senderId === decodeToken.userId;
        const isChatOpen = m.conversationId === this.conversationId();
        if(!isOwner && !isChatOpen){
          this.unreadCount.update((value)=>{
            return value+1
          })
        }
      }
    })
  }
  refreshUnread():void{
     this.httpClient.get(`${this.baseUrl}/message/unread`)
     .pipe(takeUntilDestroyed(this.destroy))
     .subscribe({
      next:(res:any)=>{
        console.log(res);
        this.unreadCount.set(res.unread);
      },
      error:(err)=>{
        console.log(err);
      }
     })
  }
  disconnect(){
    this.socket.disconnect();
  }
  ngOnDestroy(): void {
    this.socket.disconnect();
  }
}
