import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { ProfileService } from '../../../core/services/profile/profile.service';

@Component({
  selector: 'app-chanage-password',
  imports: [ReactiveFormsModule],
  templateUrl: './chanage-password.component.html',
  styleUrl: './chanage-password.component.css',
})
export class ChanagePasswordComponent {
  private formBuilder = inject(FormBuilder);
  private profileService = inject(ProfileService);

  submitting = false;
  successMessage = '';
  errorMessage = '';

  passwordForm = this.formBuilder.group({
    currentPassword: ['', Validators.required],
    newPassword: ['', [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/),
    ]],
    confirmPassword: ['', Validators.required],
  });

  get newPassword() {
    return this.passwordForm.controls.newPassword;
  }

  get confirmPasswordMatches(): boolean {
    return this.passwordForm.controls.confirmPassword.value === this.newPassword.value;
  }

  changePassword(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.passwordForm.invalid || !this.confirmPasswordMatches) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    const { currentPassword, newPassword } = this.passwordForm.getRawValue();
    this.submitting = true;

    this.profileService.ChangePassword(currentPassword!, newPassword!).pipe(
      finalize(() => this.submitting = false),
    ).subscribe({
      next: (response) => {
        const rotatedToken = response?.data?.token || response?.token;
        if (rotatedToken) localStorage.setItem('token', rotatedToken);
        this.successMessage = 'Your password has been updated successfully.';
        this.passwordForm.reset();
      },
      error: (error) => {
        const apiErrors = error?.error?.errors;
        this.errorMessage = Array.isArray(apiErrors) && apiErrors.length
          ? apiErrors.join(' ')
          : error?.error?.message || 'Could not update your password. Please check your current password and try again.';
      },
    });
  }
}
