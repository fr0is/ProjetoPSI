import { Quarto } from 'src/quarto';
import { Reserva } from 'src/reserva';

// As datas das reservas sao dias inteiros guardados em UTC, por isso todas as contas sao feitas em UTC.

// Epoca alta: 1/06 a 29/09 e 16/12 a 14/01. O resto do ano e' epoca baixa.
export function epocaAlta(data: Date): boolean {
  const dia = (data.getUTCMonth() + 1) * 100 + data.getUTCDate();
  return (dia >= 601 && dia <= 929) || dia >= 1216 || dia <= 114;
}

// Soma o preco de cada noite entre o check-in e o check-out
export function calcularPreco(quarto: Quarto, checkIn: string | Date, checkOut: string | Date): number {
  if (!quarto || !checkIn || !checkOut) {
    return 0;
  }
  const fim = new Date(checkOut);
  let preco = 0;
  for (const noite = new Date(checkIn); noite < fim; noite.setUTCDate(noite.getUTCDate() + 1)) {
    preco += epocaAlta(noite) ? quarto.precoAlta : quarto.precoBaixa;
  }
  return preco;
}

// O dia de check-out de uma reserva pode ser o dia de check-in de outra
export function sobrepoe(reserva: Reserva, checkIn: string | Date, checkOut: string | Date): boolean {
  return new Date(reserva.checkIn) < new Date(checkOut) && new Date(reserva.checkOut) > new Date(checkIn);
}

// Valor para um <input type="date">
export function paraInput(data: string | Date): string {
  return new Date(data).toISOString().slice(0, 10);
}
