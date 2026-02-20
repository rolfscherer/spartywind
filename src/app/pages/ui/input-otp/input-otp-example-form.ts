import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  type OnDestroy,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BrnInputOtp } from '@spartan-ng/brain/input-otp';
import { HlmButton } from '@spartan-ng/helm/button';
import { HlmInputOtp, HlmInputOtpGroup, HlmInputOtpSlot } from '@spartan-ng/helm/input-otp';
import { HlmToaster } from '@spartan-ng/helm/sonner';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-input-otp-example-form',
  imports: [
    ReactiveFormsModule,
    HlmButton,
    HlmToaster,
    BrnInputOtp,
    HlmInputOtp,
    HlmInputOtpGroup,
    HlmInputOtpSlot,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-toaster />

    <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-8 flex flex-col items-center">
      <div class="space-y-2 text-center">
        <h3 class="text-lg font-semibold text-blue-600 dark:text-blue-400">Secure Verification</h3>
        <p class="text-sm text-muted-foreground italic">
          Please enter the 6-digit code sent to your email.
        </p>
      </div>

      <brn-input-otp
        hlmInputOtp
        [maxLength]="maxLength"
        inputClass="disabled:cursor-not-allowed"
        formControlName="otp"
        [transformPaste]="transformPaste"
        (completed)="submit()"
      >
        <div hlmInputOtpGroup>
          <hlm-input-otp-slot index="0" />
          <hlm-input-otp-slot index="1" />
          <hlm-input-otp-slot index="2" />
          <hlm-input-otp-slot index="3" />
          <hlm-input-otp-slot index="4" />
          <hlm-input-otp-slot index="5" />
        </div>
      </brn-input-otp>

      <div class="flex flex-col gap-4 w-full max-w-xs">
        <button
          type="submit"
          hlmBtn
          class="w-full bg-blue-600 hover:bg-blue-700"
          [disabled]="form.invalid"
        >
          Verify Account
        </button>
        <button
          type="button"
          hlmBtn
          variant="ghost"
          class="w-full"
          [disabled]="isResendDisabled()"
          (click)="resendOtp()"
        >
          Resend code in <span class="font-mono ml-1">{{ countdown() }}s</span>
        </button>
      </div>

      <div class="p-3 bg-muted rounded-md text-xs font-mono w-full text-center border">
        Value: {{ form.value.otp || '------' }}
      </div>
    </form>
  `,
})
export class InputOtpExampleForm implements OnDestroy {
  private readonly _formBuilder = inject(FormBuilder);
  private _intervalId?: ReturnType<typeof setInterval>;

  public readonly countdown = signal(60);
  public readonly isResendDisabled = computed(() => this.countdown() > 0);

  public maxLength = 6;

  public transformPaste = (pastedText: string) => pastedText.replaceAll('-', '');

  public form = this._formBuilder.group({
    otp: [
      null,
      [
        Validators.required,
        Validators.minLength(this.maxLength),
        Validators.maxLength(this.maxLength),
      ],
    ],
  });

  constructor() {
    afterNextRender(() => this.startCountdown());
  }

  submit() {
    if (this.form.invalid) return;
    toast.success('OTP Submitted', {
      description: `Code ${this.form.value.otp} is being verified.`,
    });
  }

  resendOtp() {
    toast.info('OTP Resent', {
      description: 'A new verification code has been sent.',
    });
    this.resetCountdown();
  }

  ngOnDestroy() {
    this.stopCountdown();
  }

  private resetCountdown() {
    this.countdown.set(60);
    this.startCountdown();
  }

  private startCountdown() {
    this.stopCountdown();
    this._intervalId = setInterval(() => {
      this.countdown.update((countdown) => Math.max(0, countdown - 1));
      if (this.countdown() === 0) {
        this.stopCountdown();
      }
    }, 1000);
  }

  private stopCountdown() {
    if (this._intervalId) {
      clearInterval(this._intervalId);
      this._intervalId = undefined;
    }
  }
}
