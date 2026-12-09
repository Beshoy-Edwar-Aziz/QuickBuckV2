import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import { JobproviderService } from '../../services/jobprovider-service';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Room, RoomEvent, Track } from 'livekit-client';
import { AuthService } from '../../../../core/auth/services/authservice';

@Component({
  selector: 'app-interview',
  imports: [],
  templateUrl: './interview.html',
  styleUrl: './interview.css',
})
export class Interview implements OnInit, OnDestroy {
  @ViewChild('remote', { static: true }) remote!: ElementRef<HTMLDivElement>;
  @ViewChild('local', { static: true }) local!: ElementRef<HTMLVideoElement>;
  private readonly jobProviderService = inject(JobproviderService);
  private readonly authService = inject(AuthService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private destroy = inject(DestroyRef);
  room?: Room;
  message = signal('');
  micOn = signal(true);
  camOn = signal(true);
  id = signal('');
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (value) => {
        this.id.set(value.get('interviewId')!);
        this.jobProviderService
          .interviewToken(value.get('interviewId')!)
          .pipe(takeUntilDestroyed(this.destroy))
          .subscribe({
            next: ({ url, token }) => {
              this.connect(url, token);
            },
            error: (err) => {
              console.log(err);
            },
          });
      },
    });
  }
  private async connect(url: string, token: string) {
    const room = new Room({ adaptiveStream: true, dynacast: true });
    room.on(RoomEvent.TrackSubscribed, (track) => {
      // this.remote.nativeElement.appendChild(track.attach());
      const el = track.attach();
      if (track.kind === Track.Kind.Video) {
        el.style.width = '100%';
        el.style.height = '100%';
        el.style.objectFit = 'cover';
      }
      this.remote.nativeElement.appendChild(el);
    });
    room.on(RoomEvent.TrackUnsubscribed, (track) => {
      track.detach().forEach((el) => el.remove());
    });
    room.on(RoomEvent.Disconnected, () => {
      const role = this.authService.checkRole();
      if (role === 'jobseeker') {
        this.router.navigate(['/jobseeker/profile']);
      } else if (role === 'jobprovider') {
        this.router.navigate(['/jobprovider/main']);
      } else {
        this.router.navigate(['/home']);
      }
    });
    try {
      await room.connect(url, token);
      await room.localParticipant.setCameraEnabled(true);
      await room.localParticipant.setMicrophoneEnabled(true);
      const cam = room.localParticipant.getTrackPublication(Track.Source.Camera);
      cam?.track?.attach(this.local.nativeElement);
      this.room = room;
    } catch (err) {
      this.message.set('Could not start the call, check the microphone/camera permission');
      room.disconnect();
    }
  }
  async toggleMic() {
    this.micOn.set(!this.micOn());
    await this.room?.localParticipant.setMicrophoneEnabled(this.micOn());
  }
  async toggleCam() {
    this.camOn.set(!this.camOn());
    await this.room?.localParticipant.setCameraEnabled(this.camOn());
  }
  leave() {
    this.room?.disconnect();
  }
  endInterview(){
    this.jobProviderService.endInterview(this.id(),"completed")
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        this.room?.disconnect();
      },
      error:(err)=>{
        this.message.set("Could not end interview");
      }
    })
  }
  checkRole(){
    return this.authService.checkRole();
  }
  ngOnDestroy(): void {
    this.room?.disconnect();
  }
}
