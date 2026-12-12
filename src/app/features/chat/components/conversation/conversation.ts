import { Component, DestroyRef, ElementRef, EventEmitter, inject, Input, OnDestroy, OnInit, Output, signal, ViewChild, WritableSignal } from '@angular/core';
import { Chatservice } from '../../services/chatservice';
import { ActivatedRoute } from '@angular/router';
import { filter, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ChatMessage, Other } from '../../models/chatmessage';
import { TimeagoPipe } from '../../../../core/pipes/timeago-pipe';
import { AuthService } from '../../../../core/auth/services/authservice';
import { JobproviderService } from '../../../jobprovider/services/jobprovider-service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-conversation',
  imports: [TimeagoPipe],
  templateUrl: './conversation.html',
  styleUrl: './conversation.css',
})
export class Conversation implements OnInit,OnDestroy {
  @ViewChild('messageInput') msgInput!:ElementRef<HTMLInputElement>;
  @Input() conversationMode!:string;
  @Input() convId!:string;
  @Input() userInfo!:Other;
  @Output() closeBox = new EventEmitter();
  private readonly chatService = inject(Chatservice);
  private readonly authService = inject(AuthService);
  private readonly jobProviderService = inject(JobproviderService);
  private readonly route = inject(ActivatedRoute);
  private destroy = inject(DestroyRef);
  conversationId:WritableSignal<string> = signal('');
  messages:WritableSignal<ChatMessage[]> = signal([] as any);
  userInfoDoc:WritableSignal<Other> = signal({} as Other);
  baseUrl:string = 'http://localhost:8080'
  send(){
    if(this.msgInput.nativeElement.value.trim()){
    this.chatService.send(this.conversationId(),this.msgInput.nativeElement.value);
    this.msgInput.nativeElement.value = '';
    }
  }
  closeChatBox(){
    this.closeBox.emit('false');
  }
  checkRole(){
    return this.authService.checkRole();
  }
  checkSenderId(){
    const decoded:any = jwtDecode(this.authService.getToken()!);
    return decoded.userId;
  }
  getUserInfoOnFirstView(jobSeekerId:string){
        this.jobProviderService.getJobSeekerById(jobSeekerId)
        .pipe(takeUntilDestroyed(this.destroy))
        .subscribe({
          next:(res)=>{
            this.userInfoDoc.set(res.jobSeeker);
          }
        })
  }
  ngOnInit(): void {
    if(this.conversationMode==='first'){
    this.route.paramMap.subscribe({
      next:(value)=>{
        this.conversationId.set(value.get('convId')!);
        this.chatService.conversationId.set(value.get('convId')!);
        this.getUserInfoOnFirstView(value.get('jobSeekerId')!)
      }
    })
  }else{
    this.conversationId.set(this.convId);
    this.chatService.conversationId.set(this.convId);
    this.userInfoDoc.set(this.userInfo);
  }
    this.chatService.getMessageHistory(this.conversationId())
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        console.log(res);
        this.messages.set(res);
      },
      error:(err)=>{
        console.log(err);
      }
    })

    this.chatService.join(this.conversationId())
    .pipe(switchMap(()=>{
      return this.chatService.onMessage();
  }),filter((m)=>{ return m.conversationId===this.conversationId()}),takeUntilDestroyed(this.destroy)).subscribe({
      next:(msg)=>{
        console.log("Subscribe",msg);
        this.messages.update((value)=>
          [...value,msg]
        )
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  ngOnDestroy(): void {
    this.chatService.conversationId.set(null!);
  }
}
