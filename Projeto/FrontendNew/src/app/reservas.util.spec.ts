import { calcularPreco, epocaAlta, paraInput, sobrepoe } from './reservas.util';
import { Quarto } from 'src/quarto';
import { Reserva } from 'src/reserva';

describe('reservas.util', () => {
  const quarto = { precoAlta: 100, precoBaixa: 10 } as Quarto;
  const reserva = { checkIn: '2030-03-10T00:00:00.000Z', checkOut: '2030-03-15T00:00:00.000Z' } as any as Reserva;

  it('separa a epoca alta da baixa nos dias de mudanca', () => {
    for (const dia of ['06-01', '09-29', '12-16', '12-31', '01-14']) {
      expect(epocaAlta(new Date('2030-' + dia))).toBe(true, dia);
    }
    for (const dia of ['01-15', '03-05', '05-31', '09-30', '12-15']) {
      expect(epocaAlta(new Date('2030-' + dia))).toBe(false, dia);
    }
  });

  it('cobra cada noite pela sua epoca', () => {
    expect(calcularPreco(quarto, '2030-03-01', '2030-03-02')).toBe(10);
    expect(calcularPreco(quarto, '2030-05-30', '2030-06-03')).toBe(220);
    expect(calcularPreco(quarto, '2030-03-01', '2030-03-01')).toBe(0);
    expect(calcularPreco(quarto, '2030-03-01', null)).toBe(0);
  });

  it('deteta reservas sobrepostas', () => {
    expect(sobrepoe(reserva, '2030-03-11', '2030-03-12')).toBe(true);
    expect(sobrepoe(reserva, '2030-03-01', '2030-03-30')).toBe(true);
    expect(sobrepoe(reserva, '2030-03-15', '2030-03-20')).toBe(false);
    expect(sobrepoe(reserva, '2030-03-05', '2030-03-10')).toBe(false);
  });

  it('formata datas para os inputs', () => {
    expect(paraInput(reserva.checkIn)).toBe('2030-03-10');
  });
});
