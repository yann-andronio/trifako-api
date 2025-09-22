const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    name: String,
    surname: String,
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: String,
    role: {   type: String, enum: ['admin', 'superadmin'], default: 'admin'
    }
});

module.exports = mongoose.model('Admin', adminSchema);
