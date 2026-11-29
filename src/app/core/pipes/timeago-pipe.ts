import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeago',
  standalone:true
})
export class TimeagoPipe implements PipeTransform {
  private rtl = new Intl.RelativeTimeFormat('en',{numeric:'auto'})
  transform(value: string|Date|undefined|null): string {
    if(!value) return '';
    const pastTime = new Date(value).getTime();
    if(isNaN(pastTime)) return '';
    const secondsAgo = Math.floor((Date.now()-pastTime)/1000);
    if(secondsAgo<60) return "just now";
    const intervals:{unit:Intl.RelativeTimeFormatUnit;seconds:number}[]=
    [
      { unit: 'year', seconds: 31536000 },
      { unit: 'month', seconds: 2592000 },
      { unit: 'week', seconds: 604800 },
      { unit: 'day', seconds: 86400 },
      { unit: 'hour', seconds: 3600 },
      { unit: 'minute', seconds: 60 }
    ];
    for(const interval of intervals){
      const count = Math.floor(secondsAgo/interval.seconds);
      if(count>=1){
        return this.rtl.format(-count,interval.unit);
      }
    }
    return 'just now';
  }
}
