// Testes da API. Precisam de um MongoDB a correr; usam (e apagam) uma base de dados so' para testes.
process.env.MONGODB_URI = process.env.MONGODB_URI_TEST || 'mongodb://127.0.0.1:27017/psi_test';

const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert');
const mongoose = require('mongoose');
const app = require('../app');
const Quarto = require('../models/quarto');
const QuartoInstance = require('../models/quartoInstance');

let server, base, quarto, instances;
const novoId = () => String(new mongoose.Types.ObjectId());

async function get(url) {
    const res = await fetch(base + url);
    return { status: res.status, data: res.ok ? await res.json() : null };
}
async function post(url, corpo) {
    const res = await fetch(base + url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(corpo)
    });
    return { status: res.status, message: res.ok ? (await res.json()).message : null };
}
const reserva = (checkIn, checkOut, extra) => ({
    userEmail: 'rui@hoteispsi.com', emailReserva: 'rui@hoteispsi.com', nomeReserva: 'Rui',
    indicativoReserva: '+351', telefoneReserva: '912345678', nifReserva: '123456789',
    quarto: String(quarto._id), metodoDePagamento: novoId(), morada: novoId(),
    checkIn, checkOut, preco: 100, ...extra
});
const criar = (checkIn, checkOut) => post('/reserva/create', reserva(checkIn, checkOut));
const reservas = async() => (await get('/reserva/email/rui@hoteispsi.com')).data;

before(async() => {
    await new Promise(resolve => { server = app.listen(0, '127.0.0.1', resolve); });
    base = `http://127.0.0.1:${server.address().port}/catalog`;
});
beforeEach(async() => {
    await mongoose.connection.dropDatabase();
    // Um tipo de quarto com 2 quartos
    quarto = await Quarto.create({ tipo: 'Standard', indice: 1, nrQuartos: 2, precoAlta: 100, precoBaixa: 50, hotel: novoId(), servicos: [], foto: 'x' });
    instances = await QuartoInstance.create([{ numeroQuarto: 1, quarto }, { numeroQuarto: 2, quarto }]);
});
after(async() => {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
    server.close();
    server.closeAllConnections();
});

test('reservas sobrepostas esgotam os quartos, seja qual for a ordem', async() => {
    // Fora de ordem cronologica de proposito
    assert.equal((await criar('2030-03-20', '2030-03-25')).message, 'success');
    assert.equal((await criar('2030-03-01', '2030-03-05')).message, 'success');
    assert.equal((await criar('2030-03-01', '2030-03-30')).message, 'success');
    assert.equal((await criar('2030-03-21', '2030-03-22')).message, 'Nao ha quartos disponiveis');
    // entre duas reservas do primeiro quarto, encostada a ambas
    assert.equal((await criar('2030-03-05', '2030-03-20')).message, 'success');
});

test('datas ou ids invalidos sao recusados', async() => {
    assert.equal((await criar('2030-03-05', '2030-03-05')).message, 'Validation errors');
    assert.equal((await criar('2030-03-06', '2030-03-05')).message, 'Validation errors');
    assert.equal((await criar(null, null)).message, 'Validation errors');
    assert.equal((await post('/reserva/create', reserva('2030-01-01', '2030-01-02', { quarto: 'x' }))).message, 'Validation errors');
});

test('apagar uma reserva liberta o quarto', async() => {
    await criar('2030-03-01', '2030-03-05');
    await criar('2030-03-01', '2030-03-05');
    assert.equal((await criar('2030-03-01', '2030-03-05')).message, 'Nao ha quartos disponiveis');
    const [primeira] = await reservas();
    assert.equal((await post('/reserva/delete', { _id: primeira._id })).message, 'success');
    assert.equal((await reservas()).length, 1);
    assert.equal((await criar('2030-03-01', '2030-03-05')).message, 'success');
    assert.equal((await post('/reserva/delete', { _id: primeira._id })).status, 404);
});

test('alterar uma reserva nao choca consigo propria e muda de quarto se preciso', async() => {
    await criar('2030-03-01', '2030-03-05'); // quarto 1
    await criar('2030-03-10', '2030-03-15'); // quarto 1
    const [a] = await reservas();
    const alterar = (checkIn, checkOut) => post('/reserva/update', reserva(checkIn, checkOut, { _id: a._id, quarto: a.quarto._id }));
    assert.equal((await alterar('2030-03-02', '2030-03-06')).message, 'success');
    assert.equal((await reservas())[0].quarto.numeroQuarto, 1);
    assert.equal((await alterar('2030-03-11', '2030-03-12')).message, 'success');
    const depois = await QuartoInstance.find({ quarto }).sort('numeroQuarto');
    assert.deepEqual(depois.map(i => i.reservas.length), [1, 1]);
    assert.equal(String(depois[1].reservas[0]), a._id);
    // cada reserva no seu quarto
    await criar('2030-04-01', '2030-04-05');
    await criar('2030-04-01', '2030-04-05');
    assert.equal((await alterar('2030-04-02', '2030-04-03')).message, 'Nao foi possivel atualizar a reserva');
});

test('reservas por quarto', async() => {
    await criar('2030-03-01', '2030-03-05');
    assert.equal((await get('/reserva/quarto/' + instances[0]._id)).data.length, 1);
    assert.equal((await get('/reserva/quarto/' + instances[1]._id)).data.length, 0);
});

test('mudar de email leva cartoes, moradas e reservas; emails nao se repetem', async() => {
    const rui = { nome: 'Rui', email: 'rui@hoteispsi.com', password: 'a&b' };
    assert.equal((await post('/users/create', rui)).message, 'success');
    assert.equal((await post('/users/create', rui)).message, 'Email em uso');
    await post('/users/create', { ...rui, email: 'ana@hoteispsi.com' });
    await post('/morada/create', { rua: 'Rua A/B', codigoPostal: '1000-100', cidade: 'Lisboa', pais: 'Portugal', userEmail: rui.email });
    await post('/users/cartao/create', { numero: '1'.repeat(16), nome: 'Rui', prazoAno: '30', prazoMes: '10', cvv: '123', userEmail: rui.email });
    await criar('2030-03-01', '2030-03-05');

    const user = (await get('/users/' + rui.email)).data[0];
    assert.equal(user.password, 'a&b');
    assert.equal((await post('/users/update', { ...user, email: 'ana@hoteispsi.com' })).message, 'Email em uso');
    assert.equal((await post('/users/update', { ...user, email: 'rui2@hoteispsi.com' })).message, 'success');
    assert.equal((await get('/morada/rui2@hoteispsi.com')).data[0].rua, 'Rua A/B');
    assert.equal((await get('/users/rui2@hoteispsi.com/cartoes')).data.length, 1);
    assert.equal((await get('/reserva/email/rui2@hoteispsi.com')).data.length, 1);
});

test('ids inexistentes ou mal formados dao 404', async() => {
    for (const id of [novoId(), 'abc']) {
        for (const url of ['/hoteis/', '/hoteis/x/quartos/', '/reserva/', '/morada/getOne/', '/users/reserva/']) {
            assert.equal((await get(url + id)).status, 404, url + id);
        }
    }
});
