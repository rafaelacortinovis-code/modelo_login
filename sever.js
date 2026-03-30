const app = require('./app');
const port = process.env.port;


app.listen(port, () => {
    console.log('servidor rodando em http://localhost:${port}');
});