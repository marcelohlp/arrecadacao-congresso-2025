import { Component } from '@angular/core';
import { Card } from '../shared/card/card';
import { Form } from '../form/form';
import { RelatorioSimplificado } from '../relatorio/relatorio-simplificado/relatorio-simplificado';

@Component({
  selector: 'app-lancamentos',
  imports: [Card, Form, RelatorioSimplificado],
  templateUrl: './lancamentos.html',
  styleUrl: './lancamentos.css',
})
export class Lancamentos {}
