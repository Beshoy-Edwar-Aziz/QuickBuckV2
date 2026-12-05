import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NgxSpinnerService } from "ngx-spinner";
import { finalize } from 'rxjs';

export const loadInterceptor: HttpInterceptorFn = (req, next) => {
  const spinner = inject(NgxSpinnerService)
  if(!req.url.includes('message')){
  spinner.show()
  }
  return next(req).pipe(finalize(()=>{
    spinner.hide();
  }));
};
