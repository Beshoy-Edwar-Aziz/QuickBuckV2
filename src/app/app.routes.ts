import { Routes } from '@angular/router';
import { Auth } from './core/layouts/auth/auth';
import { JobseekerLayout } from './core/layouts/jobseeker-layout/jobseeker-layout';
import { JobproviderLayout } from './core/layouts/jobprovider-layout/jobprovider-layout';
import { Login } from './core/auth/components/login/login';
import { Signup } from './core/auth/components/signup/signup';
import { authGuard } from './core/guards/auth-guard';
import { loggedGuard } from './core/guards/logged-guard';
import { Main } from './features/home/component/main/main';
import { Createprovider } from './features/jobprovider/components/createprovider/createprovider';
import { MainJobProvider } from './features/jobprovider/components/main-job-provider/main-job-provider';
import { providerGuard } from './core/guards/provider-guard';
import { providerMainGuard } from './core/guards/provider-main-guard';
import { Notfound } from './shared/notfound/notfound';
import { Jobfeed } from './features/featuredjobs/components/jobfeed/jobfeed';
import { Jobview } from './features/featuredjobs/components/jobview/jobview';
import { Createjobseeker } from './features/jobseeker/components/createjobseeker/createjobseeker';
import { Profile } from './features/jobseeker/components/profile/profile';
import { MessagesLayout } from './core/layouts/messages-layout/messages-layout';
import { Conversation } from './features/chat/components/conversation/conversation';
import { Inbox } from './features/chat/components/inbox/inbox';
import { Complete } from './core/auth/components/complete/complete';
import { SsoCallback } from './core/auth/components/sso-callback/sso-callback';
import { seekerprofileGuard } from './core/guards/seekerprofile-guard';
import { seekerGuard } from './core/guards/seeker-guard';
import { Resetpassword } from './core/auth/components/resetpassword/resetpassword';
import { Reset } from './core/auth/components/reset/reset';
import { NotificationMain } from './features/Notifications/components/notification-main/notification-main';
import { Interview } from './features/jobprovider/components/interview/interview';

export const routes: Routes = [
  {path:'',redirectTo:'home',pathMatch:'full'},
  {path:'home',component:Main,title:'QuickBuck'},
  {path:'jobfeed',component:Jobfeed,title:'Job Feed'},
  {path:'jobview/:jobId',component:Jobview},
  {path:'message',canActivate:[authGuard],component:MessagesLayout,children:[
    {path:'conversation/:convId/:jobSeekerId',component:Conversation,title:'Chat Room',data:{conversationMode:'first'}},
    {path:'inbox',component:Inbox,title:'Inbox'},
    {path:'notification',component:NotificationMain,title:"Notifications"},
    {path:'interview/:interviewId',component:Interview}
  ]},
  {path:'auth',canActivate:[loggedGuard],component:Auth,children:[
    {path:'',redirectTo:'signup',pathMatch:'full'},
    {path:'login',component:Login,title:'Login'},
    {path:'signup',component:Signup,title:'Sign Up'},
    {path:'complete',component:Complete,title:'Complete Your Steps'},
    {path:'sso-callback',component:SsoCallback},
    {path:'resetpassword',component:Resetpassword,title:"Reset Password"},
    {path:'reset/:token',component:Reset,title:"Confirm Reset"}
  ]},
  {path:'jobseeker',canActivate:[authGuard],component:JobseekerLayout,children:[
    {path:'',redirectTo:'jobfeed',pathMatch:'full'},
    {path:'create',canActivate:[seekerGuard],component:Createjobseeker,title:"Job Seeker Creation"},
    {path:'profile',canActivate:[seekerprofileGuard],component:Profile,data:{mode:"owner"}},

  ]},
  {path:'jobprovider',canActivate:[authGuard],component:JobproviderLayout,children:[
    {path:'create',canActivate:[providerGuard],component:Createprovider,title:'Job Provider Creation'},
    {path:'main',canActivate:[providerMainGuard],loadComponent:()=>import('./features/jobprovider/components/main-job-provider/main-job-provider').then(m=>m.MainJobProvider),title:'Dashboard'},
    {path:'candidate/:jobSeekerId',component:Profile,data:{mode:"viewer"}}
  ]},
  {path:'**',component:Notfound,title:'Not Found'}
];
