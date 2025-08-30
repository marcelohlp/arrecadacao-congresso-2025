import { Component, effect, ElementRef, inject, Renderer2, signal } from '@angular/core';
import { AuthService } from '../../auth/auth-service';
import { DadosService } from '../../dados-service';

@Component({
  selector: 'app-alert',
  imports: [],
  templateUrl: './alert.html',
  styleUrl: './alert.css',
})
export class Alert {
  private authService = inject(AuthService);
  private dadosService = inject(DadosService);
  private elementRef = inject(ElementRef);
  private render = inject(Renderer2);

  mensagem = signal('');

  constructor() {
    effect(() => {
      const erroAuth = this.authService.erro();
      const mensagemAuth = this.authService.mensagem();
      const erroDados = this.dadosService.erro();
      const mensagemDados = this.dadosService.mensagem();
      const myDiv = this.elementRef.nativeElement.querySelector('.alert');

      if (mensagemAuth !== '') {
        this.mensagem.set(mensagemAuth);
        if (myDiv) {
          this.render.removeClass(myDiv, 'alert-success');
          this.render.removeClass(myDiv, 'alert-danger');
          const classe = erroAuth ? 'alert-danger' : 'alert-success';
          this.render.addClass(myDiv, classe);
        }
        return;
      }

      if (mensagemDados !== '') {
        this.mensagem.set(mensagemDados);
        if (myDiv) {
          this.render.removeClass(myDiv, 'alert-success');
          this.render.removeClass(myDiv, 'alert-danger');
          const classe = erroDados ? 'alert-danger' : 'alert-success';
          this.render.addClass(myDiv, classe);
        }
        return;
      }
      return;
    });
  }

  encerrar() {
    this.authService.reiniciarMensagem();
  }
}
