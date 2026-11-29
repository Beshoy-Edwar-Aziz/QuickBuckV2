import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../../../shared/navbar/navbar';
import { Footer } from '../../../shared/footer/footer';

@Component({
  selector: 'app-jobprovider-layout',
  imports: [RouterOutlet,Navbar,Footer],
  templateUrl: './jobprovider-layout.html',
  styleUrl: './jobprovider-layout.css',
})
export class JobproviderLayout {}
