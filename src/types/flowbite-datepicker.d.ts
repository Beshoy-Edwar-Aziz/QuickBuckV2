declare module 'flowbite-datepicker' {
  export class Datepicker {
    constructor(element: HTMLElement, options?: Record<string, any>);
    setDate(date: Date | string | number, options?: Record<string, any>): void;
    getDate(format?: string): Date | string | undefined;
    show(): void;
    hide(): void;
    update(options?: Record<string, any>): void;
    destroy(): void;
  }
  export class DateRangePicker{
    constructor(element:HTMLElement,options?:Record<string,any>);
    setDates(start:Date|string|number,end:Date|string|number):void;
    getDates(format?:string):(Date|string|undefined)[];
    destroy():void;
  }
}
