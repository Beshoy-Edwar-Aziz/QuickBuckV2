import { Component, computed, Input, signal, WritableSignal } from '@angular/core';
import { Job, Jobjobprovider } from '../../../jobprovider/models/jobjobprovider';
import { TimeagoPipe } from '../../../../core/pipes/timeago-pipe';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-jobcard',
  imports: [TimeagoPipe,RouterLink,TitleCasePipe],
  templateUrl: './jobcard.html',
  styleUrl: './jobcard.css',
})
export class Jobcard {
  @Input({required:true}) job!:Job;
  @Input() showBtn:WritableSignal<boolean|null> = signal(true);
  @Input({required:true}) viewState!:string;
  tilt = signal({x:0,y:0})
  threshold = 12;
  transform = computed(()=>`perspective(1000px) rotateX(${this.tilt().x}deg) rotateY(${this.tilt().y}deg)`)
     handleMove = (e:any) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        this.tilt.set({ x: y * -this.threshold, y: x * this.threshold });
    };
}
