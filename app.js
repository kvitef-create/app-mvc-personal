const express = require('express');
const app = express();
const personalRoutes = require('./routes/personalRoutes');

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use('/', personalRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor MVC corriendo en http://localhost:${PORT}`);
});