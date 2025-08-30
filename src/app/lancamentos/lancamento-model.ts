export class Lancamento {
  data: string;
  usuario: string;
  valor: number;

  constructor(data: string, usuario: string, valor: number) {
    this.data = data;
    this.usuario = usuario;
    this.valor = valor;
  }
}
