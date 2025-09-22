const mongoose = require('mongoose');

const DechetSchema = new mongoose.Schema({
    plastique: { type: Number, default: 0 },
    papier: { type: Number, default: 0 },
    organique: { type: Number, default: 0 }
});

module.exports = mongoose.model('Dechet', DechetSchema);
