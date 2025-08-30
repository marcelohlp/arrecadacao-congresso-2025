import { Component, DestroyRef, inject, signal } from '@angular/core';
import { AuthService } from '../auth/auth-service';
import { Lancamento } from '../lancamentos/lancamento-model';
import { FormsModule } from '@angular/forms';
import { DadosService } from '../dados-service';

@Component({
  selector: 'app-form',
  imports: [FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  private dadosService = inject(DadosService);
  private authService = inject(AuthService);
  private destroyRef = inject(DestroyRef);

  valor = signal<number | null>(null);

  onSubmit() {
    if (this.valor() === null || this.valor() === 0) return;
    const lancamento = new Lancamento(
      new Date()
        .toLocaleString('sv-SE', {
          timeZone: 'America/Sao_Paulo',
        })
        .replace(' ', 'T'),
      this.authService.usuario.getValue()?.email ?? '',
      this.valor() ?? 0
    );
    this.dadosService.relizarLancamento(lancamento).subscribe({
      next: () => {
        this.valor.set(null);
        const subscription = this.dadosService.obtemTodosLancamento().subscribe();
        this.destroyRef.onDestroy(() => subscription.unsubscribe());
      },
      error: (err) => {
        console.error('Erro ao enviar lançamento:', err);
      },
    });
  }
}
