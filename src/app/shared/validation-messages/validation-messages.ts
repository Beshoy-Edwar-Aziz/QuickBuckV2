import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-validation-messages',
  imports: [],
  templateUrl: './validation-messages.html',
  styleUrl: './validation-messages.css',
})
export class ValidationMessages {
   @Input({required:false}) controls!:AbstractControl|null
}
