import { Directive, ElementRef, EventEmitter, inject, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { DateRangePicker } from 'flowbite-datepicker';

@Directive({
  selector: '[appDaterangepicker]',
})
export class Daterangepicker implements OnInit, OnDestroy {
  @Input() rangeOptions:Record<string,any>= {};
  @Output() rangeChange = new EventEmitter<{start:string; end:string}>();
  private el = inject(ElementRef<HTMLElement>)
  private picker!:DateRangePicker;
  ngOnInit(): void {
    const wrapper = this.el.nativeElement;
    this.picker = new DateRangePicker(wrapper,{
      autohide:true,
      format:'yyyy-mm-dd',
      ...this.rangeOptions
    })
    wrapper.addEventListener('changeDate',this.onChange,true)
    console.log(wrapper);
  }
  private onChange=()=>{
    const inputs = this.el.nativeElement.querySelectorAll('input')
    this.rangeChange.emit({
      start:inputs[0].value ?? '',
      end:inputs[1].value ?? ''
    })
  }
  ngOnDestroy(): void {
    this.el.nativeElement.removeEventListener('changeDate',this.onChange,true);
    this.picker.destroy();
  }
}
