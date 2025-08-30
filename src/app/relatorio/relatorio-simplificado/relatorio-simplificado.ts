import { Component, computed, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GraficoPizza } from '../../grafico-pizza/grafico-pizza';
import { DadosService } from '../../dados-service';

@Component({
  selector: 'app-relatorio-simplificado',
  imports: [GraficoPizza, CommonModule],
  templateUrl: './relatorio-simplificado.html',
  styleUrl: './relatorio-simplificado.css',
})
export class RelatorioSimplificado implements OnInit {
  private dadosService = inject(DadosService);
  private destroyRef = inject(DestroyRef);

  meta = this.dadosService.meta();
  arrecadado = computed(() => this.dadosService.arrecadado());
  ultimoLancamento = computed(() => this.dadosService.ultimoLancamento());
  ultimoUsuario = computed(() => {
    const lancamento = this.ultimoLancamento();
    if (!lancamento?.usuario) return '';

    const nome = lancamento.usuario.split('@')[0];
    return nome.charAt(0).toUpperCase() + nome.slice(1);
  });

  ngOnInit() {
    const subscription = this.dadosService.obtemTodosLancamento().subscribe();
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
