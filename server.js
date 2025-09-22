const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const createSuperAdmin = require('./utils/createSuperAdmin');
const app = express();
const port = 5000;
const userRoutes = require('./routes/admin.Routes');
const authRoutes = require('./routes/auth.Routes')
const dechetsRoutes = require('./routes/dechet.Routes');
const usersRoutes = require('./routes/user.Routes');
const markerRoutes = require('./routes/markermap.Routes');
const { startSerialPort } = require('./serialport.config');




app.use(cors());
app.use(bodyParser.json());

app.use('/api', userRoutes);
app.use('/api', authRoutes);
app.use('/api', dechetsRoutes);
app.use('/api', usersRoutes);
app.use('/api', markerRoutes);


mongoose
  .connect('mongodb://localhost:27017/Tri-fako', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(async () => {
    console.log('✅ Connecté à MongoDB');
//creena alou superadmin avant de lancena serveur 
    await createSuperAdmin(); 
startSerialPort();
    app.listen(port, () => {
      console.log(`🚀 Serveur en écoute sur http://localhost:${port}`);
    });
  })
  .catch(err => {
    console.error('❌ Erreur de connexion à MongoDB :', err);
  });
