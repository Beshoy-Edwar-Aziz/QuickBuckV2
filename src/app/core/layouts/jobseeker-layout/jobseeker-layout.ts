import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../../../shared/navbar/navbar';
import { Footer } from '../../../shared/footer/footer';

@Component({
  selector: 'app-jobseeker-layout',
  imports: [RouterOutlet,Navbar,Footer],
  templateUrl: './jobseeker-layout.html',
  styleUrl: './jobseeker-layout.css',
})
export class JobseekerLayout {}
