const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware для логування
app.use((req, res, next) => {
    const log = `[${new Date().toLocaleString()}] ${req.method} ${req.url}\n`;
    
    fs.appendFile(path.join(__dirname, 'requests.log'), log, (err) => {
        if (err) console.error('Помилка запису логу:', err);
    });
    
    console.log(log.trim());
    next();
});

app.use(express.static('public'));
app.use(express.json());

// GET /product/list
app.get('/product/list', (req, res) => {
    res.json({ message: 'Список продуктів отримано' });
});

// POST /product/create
app.post('/product/create', (req, res) => {
    const product = req.body;
    res.json({ message: 'Продукт створено', product });
});

// PUT /product/:id
app.put('/product/:id', (req, res) => {
    const { id } = req.params;
    const { price } = req.body;
    res.json({ message: `Продукт ${id} оновлено`, price });
});

// DELETE /product/:id
app.delete('/product/:id', (req, res) => {
    const { id } = req.params;
    res.json({ message: `Продукт ${id} видалено` });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});