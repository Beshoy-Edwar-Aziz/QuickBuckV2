import { Component } from '@angular/core';
import { Navbar } from '../../../shared/navbar/navbar';
import { Footer } from '../../../shared/footer/footer';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-messages-layout',
  imports: [Navbar,Footer,RouterOutlet],
  templateUrl: './messages-layout.html',
  styleUrl: './messages-layout.css',
})
export class MessagesLayout {}
