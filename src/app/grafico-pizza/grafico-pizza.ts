import { Component, computed, effect, HostListener, inject, signal } from '@angular/core';
import { Color, NgxChartsModule, ScaleType } from '@swimlane/ngx-charts';
import { DadosService } from '../dados-service';

@Component({
  selector: 'app-grafico-pizza',
  imports: [NgxChartsModule],
  templateUrl: './grafico-pizza.html',
  styleUrl: './grafico-pizza.css',
})
export class GraficoPizza {
  private dadosService = inject(DadosService);

  percentual = computed(() => this.dadosService.percentual());
  data = signal([
    { name: 'Arrecadado', value: 0 },
    { name: 'Restante', value: 0 },
  ]);

  constructor() {
    effect(() => {
      this.data.set([
        { name: 'Arrecadado', value: this.percentual() },
        { name: 'Restante', value: 100 - this.percentual() },
      ]);
    });
  }

  // Configuracoes biblioteca grafico
  view = signal<[number, number]>(this.getViewSize());

  getViewSize(): [number, number] {
    const width = window.innerWidth;

    if (width >= 992) {
      return [500, 300]; // Telas grandes
    } else if (width >= 768) {
      return [400, 250]; // Tablets
    } else {
      return [300, 200]; // Celulares
    }
  }

  @HostListener('window:resize', [])
  onResize() {
    this.view.set(this.getViewSize());
  }

  showLegend = false;
  showLabels = false;
  isDoughnut = true;
  explodeSlices = false;
  gradient = false;

  colorScheme: Color = {
    name: 'customScheme',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['	#0d6efd', '#A10A28', '#C7B42C', '#AAAAAA'],
  };

  onSelect(event: any) {
    console.log('Item selecionado:', event);
  }
}
