var QuartoInstance = require('../models/quartoInstance');


exports.quartoInstance_get = function(req, res, next) {
    QuartoInstance.find({ 'quarto': req.params.quartoId })
        .populate('quarto')
        .populate('reservas')
        .exec(function(err, listInstances) {
            if (err) { return next(err); } // Error in API usage.
            res.json(listInstances);
        });
};
