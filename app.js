const express = require('express');
const app = express();
dotenv.config();
const dotenv = require('dotenv')

app.use(express.json());

// rotas
const userRoutes = require('./routes/users');
app.use('/users', userRoutes);


module.esports = app; 