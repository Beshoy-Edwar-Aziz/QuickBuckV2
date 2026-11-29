import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../../../shared/navbar/navbar';
import { Footer } from '../../../shared/footer/footer';

@Component({
  selector: 'app-auth',
  imports: [RouterOutlet,Navbar],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
   isScrolled = false;


  onScroll(event: Event): void {
    this.isScrolled = (event.target as HTMLElement).scrollTop > 10;
  }
}
