import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../auth/auth-service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  private authService = inject(AuthService);
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);

  usuarioAutenticado = signal(false);
  usuario = signal('');
  private rotaAtual = computed(() => this.router.url);
  // private rotaAtual = signal(this.router.url);

  mostrarLinkLancamentos() {
    return this.rotaAtual().startsWith('/relatorio');
  }

  mostrarLinkRelatorio() {
    return this.rotaAtual().startsWith('/lancamentos');
  }

  ngOnInit() {
    const subscription = this.authService.usuario.subscribe((usuario) => {
      this.usuario.set(
        usuario?.email
          ? usuario.email.split('@')[0].charAt(0).toUpperCase() +
              usuario.email.split('@')[0].slice(1)
          : ''
      );
      if (usuario) {
        this.usuarioAutenticado.set(true);
      } else {
        this.usuarioAutenticado.set(false);
      }
      this.destroyRef.onDestroy(() => subscription.unsubscribe());
    });
  }

  sair() {
    this.authService.logout();
  }
}
