var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');

var indexRouter = require('./routes/index');
var catalogRouter = require('./routes/catalog'); //Import routes for "catalog" area of site

var compression = require('compression');
var helmet = require('helmet');

var app = express();

app.get('/', (req, res) => res.json({ ping: true }));

// Set up mongoose connection
var mongoose = require('mongoose');
// Define MONGODB_URI para usar outra base de dados (ver README).
var mongoDB = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/psi';
mongoose.connect(mongoDB, { useNewUrlParser: true, useUnifiedTopology: true })
    .catch(() => {}); // o erro e' mostrado pelo evento 'error' abaixo
mongoose.Promise = global.Promise;
var db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(helmet());
app.use(compression()); // Compress all routes

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/catalog', catalogRouter); // Add catalog routes to middleware chain.

// catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
    // Um id mal formado e' o mesmo que nao existir
    if (err.name === 'CastError') { err = createError(404); }

    // set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    // render the error page
    res.status(err.status || 500);
    res.render('error');
});

module.exports = app;
