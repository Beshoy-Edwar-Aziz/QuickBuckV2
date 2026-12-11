import {
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { Navbar } from '../../../../shared/navbar/navbar';
import { Footer } from '../../../../shared/footer/footer';
import { AuthService } from '../../../../core/auth/services/authservice';
import { jwtDecode } from 'jwt-decode';
import { JobproviderService } from '../../../jobprovider/services/jobprovider-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Jobjobprovider } from '../../../jobprovider/models/jobjobprovider';
import { TimeagoPipe } from '../../../../core/pipes/timeago-pipe';
import { Router, RouterLink } from '@angular/router';
import { Jobcard } from '../../../featuredjobs/components/jobcard/jobcard';
import { Placeholder } from '../../../../shared/placeholder/placeholder';
import { finalize } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-main',
  imports: [Navbar, Footer, TimeagoPipe, RouterLink, Jobcard, Placeholder, ReactiveFormsModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly jobProviderService = inject(JobproviderService);
  private readonly router = inject(Router);
  private destroy = inject(DestroyRef);
  layout: WritableSignal<string> = signal('');
  jobs: WritableSignal<Jobjobprovider> = signal({} as Jobjobprovider);
  showJobFeed = signal(false);
  isLoading: WritableSignal<boolean> = signal(false);
  search = new FormControl('', { nonNullable: true });
  popularTags = ['Remote', 'Developer', 'Design', 'Marketing'];
  categoryLabels=[
      { title: 'development',label:'Development' ,icon: '💻' },
  { title: 'design',label:'Design', icon: '🎨' },
  { title: 'marketing', label:'Marketing',icon: '📣' },
  { title: 'finance', label:'Finance',icon: '📊' },
  ]
  categories = signal([] as any);
  steps = [
    { title: 'Create your profile', text: 'Sign up and upload your CV once.' },
    { title: 'Find the right job', text: 'Search and filter by category, type and location.' },
    { title: 'Apply and track', text: 'Answer screening questions and follow your applications.' },
  ];
  previewJobs = computed(() => this.jobs().jobs.slice(0, 3));
  checkUserAuthAndRole() {
    if (this.authService.getToken()) {
      const user: any = jwtDecode(this.authService.getToken()!);
      this.layout.set(user.role);
    }
  }
  searchJobs(e: Event) {
    e.preventDefault();
    this.router.navigate(['/jobfeed'], { queryParams: { q: this.search.value.trim() } });
  }
  quickSearch(tag: string) {
    this.router.navigate(['/jobfeed'], { queryParams: { q: tag } });
  }
  getJobs() {
    this.isLoading.set(true);
    this.jobProviderService
      .getJobs(1)
      .pipe(
        takeUntilDestroyed(this.destroy),
        finalize(() => this.isLoading.set(false)),
      )
      .subscribe({
        next: (res) => {
          this.jobs.set(res);
        },
        error: (err) => {
          console.log(err);
        },
      });
  }
  getCategories() {
    this.isLoading.set(true);
    this.jobProviderService
      .getCategories()
      .pipe(
        takeUntilDestroyed(this.destroy),
        finalize(() => {
          this.isLoading.set(false);
        }),
      )
      .subscribe({
        next: ({ count }) => {
          console.log(count);
          this.categories.set(count);
        },
        error: (err) => {
          console.log(err);
        },
      });
  }
  ngOnInit(): void {
    this.checkUserAuthAndRole();
    this.getJobs();
    this.getCategories();
  }
}
