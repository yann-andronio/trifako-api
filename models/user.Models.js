const mongoose = require('mongoose');

const RetraitSchema = new mongoose.Schema({
    montant: { type: Number, required: true },
    date: { type: String, required: true }
});

const UserSchema = new mongoose.Schema({
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    telephone: { type: String },
    dechets: { type: Number, default: 0 },
    wallet: { type: Number, default: 0 },
    retraits: [RetraitSchema] 
});

module.exports = mongoose.model('User', UserSchema);
