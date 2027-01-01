var mongoose = require('mongoose');
var Reserva = require('../models/reserva');
var QuartoInstance = require('../models/quartoInstance');

const { body, validationResult } = require('express-validator');

function erro404(mensagem) {
    var err = new Error(mensagem);
    err.status = 404;
    return err;
}

function procurar(query) {
    return query.populate('quarto').populate('metodoDePagamento').populate('morada');
}

exports.reserva_get_email = function(req, res, next) {
    procurar(Reserva.find({ 'userEmail': req.params.userEmail }))
        .sort('checkIn')
        .exec(function(err, listReservas) {
            if (err) { return next(err); }
            res.json(listReservas);
        });
};

exports.reserva_get_quarto = function(req, res, next) {
    procurar(Reserva.find({ 'quarto': req.params.quarto }))
        .exec(function(err, listReservas) {
            if (err) { return next(err); }
            res.json(listReservas);
        });
};

exports.reserva_get_id = function(req, res, next) {
    procurar(Reserva.findById(req.params.reservaId))
        .exec(function(err, reserva) {
            if (err) { return next(err); }
            if (reserva == null) { return next(erro404('Reserva nao encontrada')); }
            res.json(reserva);
        });
};

const CAMPOS = ['userEmail', 'emailReserva', 'nomeReserva', 'indicativoReserva', 'telefoneReserva', 'nifReserva',
    'quarto', 'metodoDePagamento', 'morada', 'checkIn', 'checkOut', 'preco'
];

const validarReserva = [
    ...['userEmail', 'emailReserva', 'nomeReserva', 'indicativoReserva', 'telefoneReserva', 'nifReserva']
    .map(campo => body(campo, campo + ' must not be empty.').trim().isLength({ min: 1 })),
    ...['quarto', 'metodoDePagamento']
    .map(campo => body(campo, campo + ' must be a valid id.').isMongoId()),
    body('preco', 'preco must be a number.').isFloat({ min: 0 }),
    body('checkIn', 'checkIn must be a date.').isISO8601().toDate(),
    body('checkOut', 'checkOut must be a date.').isISO8601().toDate(),
    body('checkOut', 'checkOut must be after checkIn.').custom((checkOut, { req }) => checkOut > req.body.checkIn),
];

function dadosReserva(req) {
    var dados = {};
    CAMPOS.filter(campo => req.body[campo] !== undefined).forEach(campo => dados[campo] = req.body[campo]);
    return dados;
}

// Procura um quarto livre (do tipo pedido) entre as duas datas.
// A reserva `ignorar` nao conta como ocupacao (usado ao alterar uma reserva existente).
// O dia de check-out de uma reserva pode ser o dia de check-in de outra.
async function procurarQuartoLivre(tipoQuarto, checkIn, checkOut, ignorar) {
    var instances = await QuartoInstance.find({ 'quarto': tipoQuarto }).sort('numeroQuarto').populate('reservas');
    return instances.find(instance => instance.reservas.every(reserva =>
        String(reserva._id) === String(ignorar) ||
        reserva.checkOut <= checkIn ||
        reserva.checkIn >= checkOut
    ));
}

// Handle Reserva create. `quarto` e' o id do tipo de quarto.
exports.reserva_create = [
    ...validarReserva,
    body('morada', 'morada must be a valid id.').isMongoId(),
    async(req, res, next) => {
        try {
            if (!validationResult(req).isEmpty()) {
                return res.json({ 'message': 'Validation errors' });
            }
            var instance = await procurarQuartoLivre(req.body.quarto, req.body.checkIn, req.body.checkOut);
            if (!instance) {
                return res.json({ 'message': 'Nao ha quartos disponiveis' });
            }
            var reserva = await Reserva.create({ ...dadosReserva(req), quarto: instance._id });
            await QuartoInstance.updateOne({ _id: instance._id }, { $addToSet: { reservas: reserva._id } });
            res.json({ 'message': 'success' });
        } catch (err) {
            next(err);
        }
    }
];

// Handle Reserva delete.
exports.reserva_delete = async function(req, res, next) {
    try {
        var reserva = mongoose.isValidObjectId(req.body._id) && await Reserva.findByIdAndDelete(req.body._id, { useFindAndModify: false });
        if (!reserva) { return next(erro404('Reserva nao encontrada')); }
        await QuartoInstance.updateMany({ reservas: reserva._id }, { $pull: { reservas: reserva._id } });
        res.json({ 'message': 'success' });
    } catch (err) {
        next(err);
    }
};

// Handle Reserva update. `quarto` e' o id do quarto (quartoInstance) atual da reserva.
exports.reserva_update = [
    body('_id').isMongoId(),
    ...validarReserva,
    // Sem morada, a reserva fica com a que tinha
    body('morada', 'morada must be a valid id.').optional().isMongoId(),
    async(req, res, next) => {
        try {
            if (!validationResult(req).isEmpty()) {
                return res.json({ 'message': 'Validation errors' });
            }
            var id = req.body._id;
            var atual = await QuartoInstance.findById(req.body.quarto);
            if (!atual || !await Reserva.exists({ _id: id })) { return next(erro404('Reserva nao encontrada')); }

            var instance = await procurarQuartoLivre(atual.quarto, req.body.checkIn, req.body.checkOut, id);
            if (!instance) {
                return res.json({ 'message': 'Nao foi possivel atualizar a reserva' });
            }
            await Reserva.updateOne({ _id: id }, { $set: { ...dadosReserva(req), quarto: instance._id } }, { runValidators: true });
            // A reserva pode ter mudado de quarto
            await QuartoInstance.updateMany({ reservas: id, _id: { $ne: instance._id } }, { $pull: { reservas: id } });
            await QuartoInstance.updateOne({ _id: instance._id }, { $addToSet: { reservas: id } });
            res.json({ 'message': 'success' });
        } catch (err) {
            next(err);
        }
    }
];
