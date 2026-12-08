import { HttpClient } from '@angular/common/http';
import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { env } from '../../../../enviroments/enviroments';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Chatservice } from '../../chat/services/chatservice';
import { jwtDecode } from 'jwt-decode';
import { AuthService } from '../../../core/auth/services/authservice';
@Injectable({
  providedIn: 'root',
})
export class Notificationservice {
  private readonly httpClient = inject(HttpClient);
  private readonly chatService = inject(Chatservice);
  private readonly authService = inject(AuthService);
  private destroy = inject(DestroyRef);
  baseUrl = env.base_url;
  unreadNotificationCount = signal(0);
  getNotifications():Observable<any>{
    return this.httpClient.get(`${this.baseUrl}/notification/getNotifications`);
  }
  readNotification(notificationId:string):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/notification/readNotification`,{
      notificationId:notificationId
    })
  }
  deleteNotification(notificationId:string):Observable<any>{
    return this.httpClient.delete(`${this.baseUrl}/notification/deleteNotification/${notificationId}`)
  }
  refreshInit(){
    this.refreshUnreadNotification();
    this.chatService.notify().subscribe((n)=>{
      const decodeToken:any = jwtDecode(this.authService.getToken()!);
      const isOwner = n.user === decodeToken.userId;
      if(!isOwner){
        this.unreadNotificationCount.update((value)=>{
          return value+1;
        })
      }
    })
  }
  refreshUnreadNotification(){
    this.httpClient.get(`${this.baseUrl}/notification/unreadNotificationCount`)
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res:any)=>{
        this.unreadNotificationCount.set(res.unread);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
}
