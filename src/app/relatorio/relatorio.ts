import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Card } from '../shared/card/card';
import { GraficoPizza } from '../grafico-pizza/grafico-pizza';
import { DadosService } from '../dados-service';

@Component({
  selector: 'app-relatorio',
  imports: [Card, GraficoPizza, CommonModule],
  templateUrl: './relatorio.html',
  styleUrl: './relatorio.css',
})
export class Relatorio implements OnInit {
  private dadosService = inject(DadosService);
  private destroyRef = inject(DestroyRef);

  data = signal(new Date());
  meta = this.dadosService.meta();
  arrecadado = computed(() => this.dadosService.arrecadado());
  restante = computed(() => this.dadosService.restante());

  ultimoLancamento = computed(() => this.dadosService.ultimoLancamento());

  ngOnInit() {
    const subscription = this.dadosService.obtemTodosLancamento().subscribe();
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
