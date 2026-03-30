const express = require('express');
const app = express();

app.use(express.json());

// rotas
const userRoutes = require('./routes/user');
app.use('/user', userRoutes);


module.exports = app;