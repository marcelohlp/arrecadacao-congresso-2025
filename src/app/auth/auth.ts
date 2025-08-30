import { Component, DestroyRef, inject } from '@angular/core';
import { Card } from '../shared/card/card';
import { AuthService } from './auth-service';
import { Router } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-auth',
  imports: [Card, FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  private authService = inject(AuthService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  onSubmit(form: NgForm) {
    if (!form.valid) {
      return;
    }
    const email = form.value.email;
    const senha = form.value.senha;
    const subscription = this.authService.login(email, senha).subscribe({
      next: () => this.router.navigate(['/lancamentos']),
    });
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
    form.reset();
  }
}
