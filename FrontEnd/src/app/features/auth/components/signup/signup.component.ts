import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { SignupRequest } from '../../../../core/models/user.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit {
  signupForm!: FormGroup;
  loading = signal(false);


  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.signupForm = this.fb.group({
      userType: ['PASSENGER', Validators.required],
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      termsAccepted: [false, Validators.requiredTrue]
    }, { validators: this.passwordMatchValidator });
  }

  get nom() { return this.signupForm.get('nom')!; }
  get prenom() { return this.signupForm.get('prenom')!; }
  get email() { return this.signupForm.get('email')!; }
  get telephone() { return this.signupForm.get('telephone')!; }
  get password() { return this.signupForm.get('password')!; }
  get confirmPassword() { return this.signupForm.get('confirmPassword')!; }
  get termsAccepted() { return this.signupForm.get('termsAccepted')!; }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  showPassword = false;

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.signupForm.get(fieldName);
    return field ? (field.invalid && (field.dirty || field.touched)) : false;
  }

  onSubmit(): void {
    if (this.signupForm.valid) {
      this.loading.set(true);


      const signupData: SignupRequest = {
        nom: this.signupForm.value.nom,
        prenom: this.signupForm.value.prenom,
        email: this.signupForm.value.email,
        telephone: this.signupForm.value.telephone,
        password: this.signupForm.value.password,
        userType: this.signupForm.value.userType
      };

      this.authService.signup(signupData).subscribe({
        next: () => {
          this.loading.set(false);
          this.toastr.success('Account created successfully! Redirecting to login...', 'Success');
          setTimeout(() => {
            this.router.navigate(['/auth/login']);
          }, 2000);
        },
        error: (error: any) => {
          this.loading.set(false);
          const message = error.error?.message || 'Signup failed. Please try again.';
          this.toastr.error(message, 'Error');
          console.error('Signup error:', error);
        }
      });
    } else {
      this.signupForm.markAllAsTouched();
      this.toastr.warning('Please fill in all required fields correctly.', 'Invalid Form');
    }
  }
}
