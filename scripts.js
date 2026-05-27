const express = require('express');

const app = express();


// HEALTH CHECK
app.get('/health', (req, res) => {

    res.status(200).json({
        status: 200,
        mensagem: "API funcionando"
    });

});


app.listen(3000, () => {
    console.log('Servidor rodando');
});