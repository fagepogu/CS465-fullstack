import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private auth = inject(AuthenticationService);
  private router = inject(Router);
  email = '';
  password = '';
  formError = '';

  onLoginSubmit(): void {
    this.formError = '';
    this.auth.login({ name: '', email: this.email }, this.password).subscribe({
      next: allowed => {
        if (allowed) this.router.navigateByUrl('/');
        else this.formError = 'Staff access is required.';
      },
      error: error => { this.formError = error.error?.message ?? 'Unable to sign in.'; }
    });
  }
}
