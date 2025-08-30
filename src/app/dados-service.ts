import { computed, inject, Injectable, signal } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { catchError, map, of, tap } from 'rxjs';
import { Lancamento } from './lancamentos/lancamento-model';

@Injectable({
  providedIn: 'root',
})
export class DadosService {
  private httpClient = inject(HttpClient);

  private lancamentos = signal<Lancamento[]>([]);
  todosLancamentos = this.lancamentos.asReadonly();

  mensagem = signal('');
  erro = signal(false);

  meta = signal(50000);
  arrecadado = computed(() => this.lancamentos().reduce((acc, l) => acc + l.valor, 0));
  restante = computed(() => {
    const diferenca = this.meta() - this.arrecadado();
    if (diferenca < 0) return 0;
    return diferenca;
  });
  percentual = computed(() => Math.round((this.arrecadado() / this.meta()) * 100 * 10) / 10);
  ultimoLancamento = computed(() => {
    if (this.lancamentos().length === 0) return null;

    return this.lancamentos().reduce((maisRecente, atual) =>
      new Date(atual.data) > new Date(maisRecente.data) ? atual : maisRecente
    );
  });

  obtemTodosLancamento() {
    return this.httpClient
      .get<{ [key: string]: any }>(
        `https://test-congresso-2025-default-rtdb.firebaseio.com/lancamento.json`
      )
      .pipe(
        catchError(() => {
          this.mensagem.set('Falha ao obter dados dos lançamentos!');
          this.erro.set(true);
          return of([]);
        }),
        map((response: { [key: string]: any }) => {
          const lancamentosArray: Lancamento[] = [];
          for (const key in response) {
            if (response.hasOwnProperty(key)) {
              const item = response[key];
              lancamentosArray.push(new Lancamento(item.data, item.usuario, item.valor));
            }
          }
          this.lancamentos.set(lancamentosArray);
        })
      );
  }

  relizarLancamento(lancamento: Lancamento) {
    return this.httpClient
      .post('https://test-congresso-2025-default-rtdb.firebaseio.com/lancamento.json', lancamento)
      .pipe(
        tap(() => {
          this.mensagem.set('Lançamento efetuado com sucesso!');
          return of([]);
        }),
        catchError(() => {
          this.mensagem.set('Falha ao efetuar lançamento!');
          this.erro.set(true);
          return of(null);
        })
      );
  }

  reiniciarMensagem() {
    this.erro.set(false);
    this.mensagem.set('');
  }
}
