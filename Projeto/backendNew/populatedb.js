#! /usr/bin/env node

/*
 * Preenche a base de dados com os hoteis, quartos e utilizadores de exemplo.
 *
 *   npm run populate                          usa MONGODB_URI ou mongodb://127.0.0.1:27017/psi
 *   npm run populate -- <uri>                 usa outra base de dados
 *   npm run populate -- --reset               APAGA os dados existentes e volta a preencher
 */

var mongoose = require('mongoose');
var Hotel = require('./models/hotel');
var Quarto = require('./models/quarto');
var QuartoInstance = require('./models/quartoInstance');
var Utilizador = require('./models/utilizador');
var Cartao = require('./models/cartaoMB');
var Morada = require('./models/morada');
var Reserva = require('./models/reserva');

var args = process.argv.slice(2);
var reset = args.includes('--reset');
var mongoDB = args.find(arg => arg.startsWith('mongodb')) || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/psi';

function hotelCreate(nome, descricao, local, zona, codigoPostal, pais, latitude, longitude, codigoRegiao, telefone, email, servicos, fotos, fotoPath) {
    return Hotel.create({ nome, descricao, local, zona, codigoPostal, pais, latitude, longitude, codigoRegiao, telefone, email, servicos, fotos, fotoPath });
}

function quartoCreate(tipo, indice, nrQuartos, precoAlta, precoBaixa, hotel, servicos, foto) {
    return Quarto.create({ tipo, indice, nrQuartos, precoAlta, precoBaixa, hotel, servicos, foto });
}

async function createHoteis() {
    return [
        await hotelCreate('Douro Vinhas', ['Com uma vista de cortar o fôlego para o Rio Douro e para o Rio Tedo, é no coração do Douro Vinhateiro que surge o Hotel Douro Vinhas. Com uma forte componente de agro e enoturismo, esta unidade estende-se pela centenária Quinta do Moreira.', 'Na margem sul do Douro, perto da pitoresca aldeia do Marmelal, a propriedade que acolhe o Hotel Douro Vinhas fica muito próxima de um dos dois marcos mandados construir pelo Marquês de Pombal em 1757. Classificados como imóveis de interesse público, serviam para demarcar a zona dos vinhos generosos do Douro, à época sob jurisdição da Companhia Geral da Agricultura das Vinhas Douro. Nascia assim a primeira região demarcada de vinhos do mundo. Hoje, os vinhedos em socalcos tornam única a paisagem que rodeia esta unidade.', 'Numa primeira fase com apenas sete quartos, o Hotel Douro Vinhas distingue-se pela localização, pelo charme e pela exclusividade. Aqui poderá desfrutar da calma e do silêncio, do cenário, mas também a piscina exterior, da gastronomia regional do restaurante Moreira, cujos grandes janelões permitem admirar a envolvente. Mas também das visitas à adega e provas de vinhos do Porto, produzidos no local.', 'Poderá ainda aproveitar para passear entre as vinhas, pelo olival ou pelo amendoal (particularmente bonito durante as amendoeiras em flor), sempre com o Tedo e o Douro como companhia. Para completar a estadia, faça um cruzeiro fluvial, visite as quintas vinícolas da região ou faça um passeio de comboio. Ver as amendoeiras em flor ou participar nas vindimas são outras sugestões.', ], 'Hotel Douro Vinhas', 'Quinta do Moreira – Marmelal', '5110-672 Armamar', 'Portugal', '41°09\'26.0"N', '7°38\'26.0"W', 351, 254249000, 'dourovinhas@hoteispsi.com', ['Adega Moreira', 'Acesso gratuito à internet via wi-fi', 'Serviço de lavandaria', 'Acessos para pessoas com mobilidade reduzida', 'Receção 24 horas', 'Biblioteca', ], ['/assets/Imagens/HotelDV/lounge.jpg', '/assets/Imagens/HotelDV/piscina.jpg', '/assets/Imagens/HotelDV/rececao.jpg', '/assets/Imagens/HotelDV/restaurante.jpg', '/assets/Imagens/HotelDV/standard.jpg', '/assets/Imagens/HotelDV/suite.jpg', '/assets/Imagens/HotelDV/suiteDeluxe.jpg', '/assets/Imagens/HotelDV/suiteDuplex.jpg', '/assets/Imagens/HotelDV/varanda.jpg', '/assets/Imagens/HotelDV/vinha.jpg', '/assets/Imagens/HotelDV/wc.jpg', ], '/assets/Imagens/HotelDV/'),
        await hotelCreate('A Ver o Mar', ['Situado na pitoresca vila da Ericeira, mesmo em cima da praia, este hotel com história e tradição, que resulta da reabilitação do marcante Hotel de Turismo da Ericeira, tem como cenário o Oceano Atlântico.', 'A 30 minutos de Lisboa, com acesso direto por autoestrada, o hotel A Ver o Mar dispõe de quatro tipologias de quarto, destacando-se os que têm varanda e vista para o mar. Este hotel na Ericeira inclui um restaurante, dois bares, salas para eventos e reuniões empresariais, clube de crianças e parque infantil e um moderno clube de saúde com salas de massagens, jacuzzi, sauna, banho turco e ginásio.', 'Durante a sua estadia no hotel A Ver o Mar, não deixe de dar um mergulho nas duas piscinas para adultos, uma das quais de água salgada. Já as crianças vão adorar os escorregas aquáticos.', 'Partindo deste hotel na Ericeira, aventure-se a conhecer as praias da região. E saiba que se apreciar desportos de ondas, está em plena reserva mundial de surf, e palco de uma das etapas do circuito WSL World Tour que junta os melhores surfistas do mundo. Pode ainda visitar o Palácio Nacional de Mafra ou Sintra, a 20 minutos de distância do hotel A Ver o Mar, de carro.', 'No verão, a animação da vila aumenta graças a vários festivais,entre os quais um dedicado exclusivamente à música reggae.', ], 'Hotel A Ver o Mar', 'Largo dos Navegantes', '2655-320 Ericeira', 'Portugal', '38°57\'56.0"N', '9°25\'09.0"W', 351, 261869700, 'averomar@hoteispsi.com', ['Jardins e espaços exteriores', 'Piscina exterior para adultos e crianças', 'Acesso gratuito à internet via wi-fi', 'Parque de estacionamento', 'Nep Kids Club', 'Parque infantil', 'Sala de jogos', 'Serviço de lavandaria', 'Acessos para pessoas com mobilidade reduzida', 'Clube de saúde', 'Receção 24 horas', ], ['/assets/Imagens/HotelAVerOMar/comida.jpg', '/assets/Imagens/HotelAVerOMar/lounge.jpg', '/assets/Imagens/HotelAVerOMar/massagem.jpg', '/assets/Imagens/HotelAVerOMar/piscina.jpg', '/assets/Imagens/HotelAVerOMar/quarto2.jpg', '/assets/Imagens/HotelAVerOMar/rececao.jpg', '/assets/Imagens/HotelAVerOMar/restaurante.jpg', '/assets/Imagens/HotelAVerOMar/standard.jpg', '/assets/Imagens/HotelAVerOMar/suiteJunior.jpg', '/assets/Imagens/HotelAVerOMar/suiteJuniorSuperior.jpg', '/assets/Imagens/HotelAVerOMar/vistaCimaHotel.jpg', '/assets/Imagens/HotelAVerOMar/vistaPraia.jpg', ], '/assets/Imagens/HotelAVerOMar/'),
        await hotelCreate('Mediterrâneo', ['Encontrará o Hotel Mediterrâneo mesmo junto à praia e apenas a cinco minutos do centro de Albufeira, no Algarve.', 'Este hotel em Albufeira oferece quartos modernos e amplos, dos quais se destacam os com vista para o mar ou as suítes. Todos têm kitchenette, sendo ideais para famílias com crianças.', 'Conta ainda com um bar, um restaurante com buffet internacional e piscinas exteriores para adultos e crianças, prometendo dias de muito sol e animação. Tem ainda uma sala de jogos, parque infantil, clube de crianças com atividades para os mais novos e animadores próprios, spa com piscina interior, banho turco e jacuzzi, salas de massagem, ginásio e wi-fi gratuito em todas as zonas.', 'Durante a sua estadia aproveite para conhecer as irresistíveis praias de Albufeira, aventurar-se em desportos náuticos ou desfrutar das animadas ruas da cidade, repletas de bares, restaurantes e comércio, ou passear na marina.', 'Pode também visitar diferentes parques temáticos como o Zoomarine, Aqualand e Aquashow.', ], 'Hotel Mediterrâneo', 'Praia da Galé', '8200-995 Albufeira', 'Portugal', '37°04\'55.0"N', '8°19\'03.0"W', 351, 289570700, 'mediterraneo@hoteispsi.com', ['Jardins e espaços exteriores', 'Piscina exterior para adultos e crianças', 'Acesso gratuito à internet via wi-fi', 'Parque de estacionamento', 'Nep Kids Club', 'Parque infantil', 'Sala de jogos', 'Serviço de lavandaria', 'Acessos para pessoas com mobilidade reduzida', 'Clube de Saúde', 'Receção 24 horas', 'Lojas', ], ['/assets/Imagens/HotelMediterraneo/lounge.jpg', '/assets/Imagens/HotelMediterraneo/piscina.jpg', '/assets/Imagens/HotelMediterraneo/piscinaInterior.jpg', '/assets/Imagens/HotelMediterraneo/quarto.jpg', '/assets/Imagens/HotelMediterraneo/rececao.jpg', '/assets/Imagens/HotelMediterraneo/restaurante.jpg', '/assets/Imagens/HotelMediterraneo/suiteJunior.jpg', '/assets/Imagens/HotelMediterraneo/suiteSenior.jpg', '/assets/Imagens/HotelMediterraneo/vista.jpg', '/assets/Imagens/HotelMediterraneo/vistaCima.jpg', ], '/assets/Imagens/HotelMediterraneo/'),
    ];
}

async function createQuartos(hoteis) {
    return [
        await quartoCreate('Standard', 1, 3, 270, 180, hoteis[0], ['Telefone', 'Wi-fi gratuito', 'Ar condicionado', 'Televisão LED', 'Canais por cabo', 'Mini-bar', 'Cofre', 'Casa de banho privativa com telefone', 'Secador de cabelo', 'Espelho de maquilhagem', 'Produtos de higiene pessoal gratuitos', '-', 'Fechadura eletrónica de segurança', '-', 'Roupão e chinelos', 'Maquina de café', ], '/assets/Imagens/HotelDV/standard.jpg'),
        await quartoCreate('Suite', 2, 1, 330, 250, hoteis[0], ['Telefone', 'Wi-fi gratuito', 'Ar condicionado', 'Televisão LED', 'Canais por cabo', '-', 'Cofre', 'Casa de banho privativa com telefone', 'Secador de cabelo', 'Espelho de maquilhagem', 'Produtos de higiene pessoal gratuitos', '-', 'Fechadura eletrónica de segurança', 'Sala-de-estar', 'Roupão e chinelos', 'Maquina de café', ], '/assets/Imagens/HotelDV/suite.jpg'),
        await quartoCreate('Suite Duplex', 3, 1, 350, 270, hoteis[0], ['Telefone', 'Wi-fi gratuito', 'Ar condicionado', 'Televisão LED', 'Canais por cabo', '-', 'Cofre', 'Casa de banho privativa com telefone', 'Secador de cabelo', 'Espelho de maquilhagem', 'Produtos de higiene pessoal gratuitos', 'Serviço de quarto 24 horas', 'Fechadura eletrónica de segurança', 'Sala-de-estar', 'Roupão e chinelos', 'Maquina de café', ], '/assets/Imagens/HotelDV/suiteDuplex.jpg'),
        await quartoCreate('Suite Deluxe', 4, 1, 450, 310, hoteis[0], ['Telefone', 'Wi-fi gratuito', 'Ar condicionado', 'Televisão LED', 'Canais por cabo', '-', 'Cofre', 'Casa de banho privativa com telefone', 'Secador de cabelo', 'Espelho de maquilhagem', 'Produtos de higiene pessoal gratuitos', 'Serviço de quarto 24 horas', 'Fechadura eletrónica de segurança', 'Sala-de-estar', 'Roupão e chinelos', 'Maquina de café', ], '/assets/Imagens/HotelDV/suiteDeluxe.jpg'),
        await quartoCreate('Standard', 1, 182, 160, 90, hoteis[1], ['Telefone', 'Wi-fi gratuito', 'Ar condicionado', 'Televisão LCD', 'Canais por cabo', 'Mini-bar', 'Cofre', 'Casa de banho privativa com telefone', 'Secador de cabelo', 'Produtos de higiene pessoal gratuitos', 'Fechadura eletrónica de segurança', 'Serviço de quarto 24 horas', '-', '-', 'Chaleira', ], '/assets/Imagens/HotelAVerOMar/standard.jpg'),
        await quartoCreate('Suite Junior', 2, 5, 180, 120, hoteis[1], ['Telefone', 'Wi-fi gratuito', 'Ar condicionado', 'Televisão LCD', 'Canais por cabo', 'Mini-bar', 'Cofre', 'Casa de banho privativa com telefone', 'Secador de cabelo', 'Produtos de higiene pessoal gratuitos', 'Fechadura eletrónica de segurança', 'Serviço de quarto 24 horas', 'Sala-de-estar', '-', 'Chaleira', ], '/assets/Imagens/HotelAVerOMar/suiteJunior.jpg'),
        await quartoCreate('Suite Junior Superior', 3, 15, 210, 130, hoteis[1], ['Telefone', 'Wi-fi gratuito', 'Ar condicionado', 'Televisão LCD', 'Canais por cabo', 'Cofre', 'Casa de banho privativa com telefone', 'Secador de cabelo', 'Produtos de higiene pessoal gratuitos', 'Fechadura eletrónica de segurança', 'Serviço de quarto 24 horas', 'Sala-de-estar', 'Varanda', 'Chaleira', ], '/assets/Imagens/HotelAVerOMar/suiteJuniorSuperior.jpg'),
        await quartoCreate('Standard', 1, 114, 210, 70, hoteis[2], ['Telefone', 'Wi-fi grátis', 'Ar Condicionado', 'Televisão LCD', 'Canais por Cabo', 'Cofre', 'Casa de banho privativa com telefone', 'Secador de Cabelo', 'Espelho de maquilhagem', 'Produtos de Higiene Pessoal Gratuitos', 'Kitchenette', 'Fechadura Eletrónica de Segurança', 'Serviço de Quarto 24 horas', '-', '-', 'Frigorífico', 'Micro-ondas', '-', 'Chaleira', ], '/assets/Imagens/HotelMediterraneo/quarto.jpg'),
        await quartoCreate('Suite Junior', 2, 98, 250, 90, hoteis[2], ['Telefone', 'Wi-fi grátis', 'Ar Condicionado', 'Televisão LCD', 'Canais por Cabo', 'Cofre', 'Casa de banho privativa com telefone', 'Secador de Cabelo', 'Espelho de maquilhagem', 'Produtos de Higiene Pessoal Gratuitos', 'Kitchenette', 'Fechadura Eletrónica de Segurança', 'Serviço de Quarto 24 horas', '-', 'Varanda', 'Frigorífico', 'Micro-ondas', 'Sala-de-estar', 'Chaleira', ], '/assets/Imagens/HotelMediterraneo/suiteJunior.jpg'),
        await quartoCreate('Suite Senior', 3, 8, 240, 120, hoteis[2], ['Telefone', 'Wi-fi grátis', 'Ar Condicionado', 'Televisão LCD', 'Canais por Cabo', 'Cofre', 'Casa de banho privativa com telefone', 'Secador de Cabelo', 'Espelho de maquilhagem', 'Produtos de Higiene Pessoal Gratuitos', 'Kitchenette', 'Fechadura Eletrónica de Segurança', 'Serviço de Quarto 24 horas', 'Sofá-cama', 'Varanda', 'Frigorífico', 'Micro-ondas', 'Sala-de-estar', 'Chaleira', ], '/assets/Imagens/HotelMediterraneo/suiteSenior.jpg'),
    ];
}

// Cria os quartos fisicos de cada tipo, numerados de seguida dentro de cada hotel
async function createQuartoInstances(quartos) {
    var ultimoNumero = {};
    var instances = [];
    for (let quarto of quartos) {
        for (let i = 0; i < quarto.nrQuartos; i++) {
            ultimoNumero[quarto.hotel] = (ultimoNumero[quarto.hotel] || 0) + 1;
            instances.push({ numeroQuarto: ultimoNumero[quarto.hotel], quarto: quarto._id, reservas: [] });
        }
    }
    await QuartoInstance.insertMany(instances);
}

async function createUsers() {
    await Utilizador.create({ nome: 'Mena', email: 'mena@hoteispsi.com', password: '123' });
    await Utilizador.create({ nome: 'Dio', email: 'dio@hoteispsi.com', password: 'ZaWarudo' });
}

async function main() {
    await mongoose.connect(mongoDB, { useNewUrlParser: true, useUnifiedTopology: true });
    if (reset) {
        for (let modelo of [Hotel, Quarto, QuartoInstance, Utilizador, Cartao, Morada, Reserva]) {
            await modelo.deleteMany({});
        }
    } else if (await Hotel.countDocuments() > 0) {
        throw new Error('A base de dados ja tem hoteis. Usa --reset para apagar tudo e voltar a preencher.');
    }
    var hoteis = await createHoteis();
    var quartos = await createQuartos(hoteis);
    await createQuartoInstances(quartos);
    await createUsers();
    console.log('Sucesso :D ' + hoteis.length + ' hoteis, ' + quartos.length + ' tipos de quarto.');
}

main()
    .catch(err => {
        console.error('ERRO: ' + err.message);
        process.exitCode = 1;
    })
    .then(() => mongoose.disconnect());
