import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Alert } from './shared/alert/alert';
import { Auth } from './auth/auth';
import { AuthService } from './auth/auth-service';
import { filter } from 'rxjs';
import { DadosService } from './dados-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Alert],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private authService = inject(AuthService);
  private dadosService = inject(DadosService);
  private router = inject(Router);
  exibirMensagem = signal(false);

  private sincronizarErro = effect(() => {
    if (this.authService.mensagem() || this.dadosService.mensagem()) {
      this.exibirMensagem.set(true);
      const timer = setTimeout(() => {
        this.exibirMensagem.set(false);
        this.authService.reiniciarMensagem();
        this.dadosService.reiniciarMensagem();
      }, 10000);
      () => clearTimeout(timer);
    } else {
      this.exibirMensagem.set(false);
    }
    return;
  });

  ngOnInit() {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      const rotaAtual = this.router.url;
      const user = this.authService.usuario.getValue(); // ou subscribe ao usuário, dependendo da sua implementação

      const rotasPublicas = ['/auth', '/relatorio'];

      if (!user && !rotasPublicas.some((r) => rotaAtual.startsWith(r))) {
        this.authService.mensagem.set('Sessão expirada. Faça login novamente.');
        this.router.navigate(['/auth']);
      }
    });
  }
}
