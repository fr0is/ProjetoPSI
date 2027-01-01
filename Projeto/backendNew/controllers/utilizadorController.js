var Utilizador = require('../models/utilizador');
var CartaoMB = require('../models/cartaoMB');
var Morada = require('../models/morada');
var Reserva = require('../models/reserva');

const { body, validationResult } = require('express-validator');

exports.utilizador_get = function(req, res, next) {
    Utilizador.find({ 'email': req.params.email })
        .exec(function(err, user) {
            if (err) { return next(err); }
            res.json(user);
        });
};

const validarUtilizador = ['nome', 'email', 'password']
    .map(campo => body(campo, campo + ' must not be empty.').trim().isLength({ min: 1 }));

// Handle Utilizador create.
exports.utilizador_create = [
    ...validarUtilizador,
    async(req, res, next) => {
        try {
            if (!validationResult(req).isEmpty()) {
                return res.json({ 'message': 'Validation errors' });
            }
            if (await Utilizador.exists({ email: req.body.email })) {
                return res.json({ 'message': 'Email em uso' });
            }
            await Utilizador.create({
                nome: req.body.nome,
                email: req.body.email,
                password: req.body.password
            });
            res.json({ 'message': 'success' });
        } catch (err) {
            next(err);
        }
    }
];

// Handle Utilizador update.
exports.utilizador_update = [
    body('_id').isMongoId(),
    ...validarUtilizador,
    ...['indicativo', 'telefone', 'nif'].map(campo => body(campo).optional({ nullable: true }).trim()),
    async(req, res, next) => {
        try {
            if (!validationResult(req).isEmpty()) {
                return res.json({ 'message': 'Validation errors' });
            }
            var { _id, nome, email, password, indicativo, telefone, nif } = req.body;
            var atual = await Utilizador.findById(_id);
            if (!atual) {
                var err = new Error('Utilizador nao encontrado');
                err.status = 404;
                return next(err);
            }
            if (await Utilizador.exists({ email: email, _id: { $ne: _id } })) {
                return res.json({ 'message': 'Email em uso' });
            }
            await Utilizador.updateOne({ _id: _id }, { $set: { nome, email, password, indicativo, telefone, nif } });
            // Cartoes, moradas e reservas estao ligados ao utilizador pelo email
            if (atual.email !== email) {
                for (let modelo of [CartaoMB, Morada, Reserva]) {
                    await modelo.updateMany({ userEmail: atual.email }, { $set: { userEmail: email } });
                }
            }
            res.json({ 'message': 'success' });
        } catch (err) {
            next(err);
        }
    }
];
