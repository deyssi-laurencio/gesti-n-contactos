const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const contactRoutes = require('./routes/contactRoutes');
const path = require('path');

const app = express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Tu nueva URI de conexión con el ajuste de contraseña seguro para Node.js
const uri = "mongodb+srv://deyssiaquino502_db_user:Laurencio%2330@cluster0.xszihrv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(uri)
  .then(() => console.log('¡Conectado exitosamente a la base de datos de AtenciónTotal (Deyssi)!'))
  .catch(err => {
    console.error('Error de conexión:', err.message);
    console.log('Asegúrate de que la IP de la empresa esté permitida en Network Access de Atlas.');
  });

app.use('/api/contacts', contactRoutes);

app.listen(3000, () => console.log('API REST corriendo en http://localhost:3000'));