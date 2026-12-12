import { Component, computed, DestroyRef, HostListener, inject, Input, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService as auth} from '../../core/auth/services/authservice';
import { Chatservice } from '../../features/chat/services/chatservice';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';
import { Notificationservice } from '../../features/Notifications/services/notificationservice';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  @Input({required:true}) layout!:string;
  private readonly authService = inject(auth);
  private readonly chatService = inject(Chatservice);
  private readonly notificationService = inject(Notificationservice);
  private readonly toastrService = inject(ToastrService);
  private readonly router = inject(Router);
  private destroy = inject(DestroyRef);
  isScrolled = signal(false);
  isMenuOpen = signal(false);
  unreadCounter = computed(()=>this.chatService.unreadCount());
  unreadNotificationCounter = computed(()=>this.notificationService.unreadNotificationCount());
   @HostListener('window:scroll')
  onWindowScroll():void{
    this.isScrolled.set(window.scrollY > 10);
  }
  checkAuth():boolean{
    return this.authService.isAuthenticated();
  }
  checkRole():string{
    if(this.authService.checkRole()){
    return this.authService.checkRole();
    }else{
      return 'auth'
    }
  }
  get navLinks(){
    const links = [
      {path:'/home',label:"Home"},
      {path:'/jobfeed',label:"Find jobs"}
    ]
    if(this.checkRole()==='jobseeker'){
      links.push({path:'/jobseeker/profile',label:"Profile"})
    }
    if(this.checkRole()==='jobprovider'){
      links.push({path:'/jobprovider/main',label:"Dashboard"})
    }
    return links
  }
  logout(){
    this.authService.logout();
    this.chatService.disconnect();
    this.router.navigate(['/auth']);
  }
  ngOnInit(): void {
    this.onWindowScroll();
    if(this.checkRole()){
      this.chatService.onMessage()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next:(res)=>{
          console.log(res);
          this.chatService.refreshUnread();
        }
      })
       this.chatService.notify()
      .pipe(takeUntilDestroyed(this.destroy))
       .subscribe({
        next:(res)=>{
          this.toastrService.info(`Your Application: ${res.application} Status Has Been Updated to: ${res.status}`,"Notification",{
            timeOut:8000,
            progressBar:true
          });
        }
      })
    }
  }
}
