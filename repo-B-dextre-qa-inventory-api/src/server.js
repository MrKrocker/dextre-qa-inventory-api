const express = require('express');
const stockRoute = require('./routes/stock.route');

const app = express();
app.use(express.json());
app.use('/stock', stockRoute);

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`inventory-api listening on ${PORT}`));
