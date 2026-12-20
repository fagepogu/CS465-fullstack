var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
require('dotenv').config();
// Define routes
var indexRouter = require('./app_server/routes/index');
var aboutRouter = require('./app_server/routes/about');
var contactRouter = require('./app_server/routes/contact');
var travelRouter = require('./app_server/routes/travel');
var mealsRouter = require('./app_server/routes/meals');
var roomsRouter = require('./app_server/routes/rooms');
var usersRouter = require('./app_server/routes/users');
var newsRouter = require('./app_server/routes/news');
var apiRouter = require('./app_api/routes/index');
var portfolioRouter = require('./app_server/routes/portfolio');
var handlebars = require('hbs');
var passport = require('passport');
require('./app_api/config/passport');

// Bring in the database
require('./app_api/models/db');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'app_server', 'views'));

// register handlebars partials (https://www.npmjs.com/package/hbs)
handlebars.registerPartials(__dirname + '/app_server/views/partials');
handlebars.registerHelper('isCurrentPath', function (route, options) {
  const currentPath = options.data.root.currentPath;
  return route === '/' ? currentPath === '/' : currentPath === route || currentPath.startsWith(route + '/');
});

app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use((req, res, next) => {
  res.locals.hasSession = Boolean(req.cookies.travlr_session);
  res.locals.currentPath = req.path;
  next();
});
app.use(express.static(path.join(__dirname, 'public')));
app.use(passport.initialize());

// Enable CORS
app.use('/api', (req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  next();
});

// wire-up routes to controllers
app.use('/about', aboutRouter);
app.use('/contact', contactRouter);
app.use('/', portfolioRouter);
app.use('/', indexRouter);
app.use('/meals', mealsRouter);
app.use('/rooms', roomsRouter);
app.use('/travel', travelRouter);
app.use('/users', usersRouter);
app.use('/news', newsRouter);
app.use('/api', apiRouter);

app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    return res
      .status(401)
      .json({"message": err.name + ": " + err.message});
  }
  return next(err);
});

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
