const express = require('express');
const cookieParser = require('cookie-parser');
const xss = require('xss-clean');
const rateLimit = require('express-rate-limit');

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(xss());  

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});
app.use('/api/', limiter);

app.use('/api/v1/auth', require('./src/routes/auth.routes'));
app.use('/api/v1', require('./src/routes/protected.routes'));

module.exports = app;