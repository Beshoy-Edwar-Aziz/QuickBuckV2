import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, REQUEST } from '@angular/core';
import { SignupData } from '../models/Signup.inteface';
import { Observable } from 'rxjs';
import { Login } from '../models/login.interface';
import { CookieService } from 'ngx-cookie-service';
import { isPlatformBrowser } from '@angular/common';
import {jwtDecode} from 'jwt-decode';
import { AuthService as auth } from '@auth0/auth0-angular';
import { env } from '../../../../enviroments/enviroments';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly cookieService = inject(CookieService);
  private readonly request = inject(REQUEST);
  private readonly platform = inject(PLATFORM_ID);
  protected auth = inject(auth,{optional:true});
  private expiryTimer?:ReturnType<typeof setTimeout>;
  baseUrl:string = env.base_url;
  saveToken(token:string){
    this.cookieService.set('token',token,{
      path:'/',
      expires: new Date(Date.now()+60*60*1000),
      sameSite:'Strict'
    });
    this.scheduleTimeOut();
  }
  saveTempToken(token:string){
    this.cookieService.set('tempoToken',token,{
      path:'/',
      expires: new Date(Date.now()+10*60*1000),
      sameSite:'Strict'
    });
  }
  scheduleTimeOut(){
    try{
      clearTimeout(this.expiryTimer);
      const decode = jwtDecode(this.getToken()!);
      const exp = decode.exp;
      const ms = exp!*1000-Date.now();
      if(ms<=0){
        return this.logout();
      }
      this.expiryTimer = setTimeout(()=>{
        this.logout()
      },Math.min(ms,2_147_483_647))
    }catch(err){
      return this.logout();
    }
  }
  getToken():string|undefined{
    if(isPlatformBrowser(this.platform)){
      return this.cookieService.get('token');
    }else{
      return this.request?.headers.get('cookie')?.split('token=')[1];
    }
  }
  getTempToken():string|undefined{
    if(isPlatformBrowser(this.platform)){
      return this.cookieService.get('tempoToken');
    }else{
      return this.request?.headers.get('tempoToken')?.split('tempoToken=')[1];
    }
  }
  getSSO(data:any):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/auth/sso`,{
      ssoToken:data.__raw
    })
  }
  completeStep(tempoToken:string,role:string):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/auth/complete`,{
      tempoToken:tempoToken,
      role:role
    })
  }
  isAuthenticated():boolean{
    if(this.getToken()){
      return true;
    }
    return false;
  }
  checkRole(){
    if(this.getToken()){
    const decodedToken:any = jwtDecode(this.getToken()!);
    return decodedToken.role;
    }else{
      return null
    }
  }
  logout(){
    clearTimeout(this.expiryTimer);
    this.auth!.logout({logoutParams:{returnTo:`${window.location.origin}/auth/login`}});
    this.cookieService.delete('token','/');
  }
  signup(userInfo:SignupData):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/auth/signup`,userInfo);
  }
  login(userInfo:Login):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/auth/login`,userInfo);
  }
  resetPassword(email:string):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/auth/resetPassword`,{
      email:email
    })
  }
  resetPasswordToken(token:string):Observable<any>{
    return this.httpClient.get(`${this.baseUrl}/auth/reset/${token}`);
  }
  confirmNewPassword(userId:string,newPassword:string,token:string):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/auth/newPassword`,{
      newPassword:newPassword,
      token:token,
      userId:userId
    })
  }
  saveResetPasswordToken(token:string){
    this.cookieService.set('resetToken',token,{
      path:'/',
      expires: new Date(Date.now()+3600000),
      sameSite:'Strict'
    });
  }
  getResetToken():string|undefined{
     if(isPlatformBrowser(this.platform)){
      return this.cookieService.get('resetToken');
    }else{
      return this.request?.headers.get('resetToken')?.split('resetToken=')[1];
    }
  }
}
