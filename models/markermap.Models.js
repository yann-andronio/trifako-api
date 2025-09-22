// models/Marker.js
const mongoose = require('mongoose');

const MarkermapSchema = new mongoose.Schema({
    position: {
        type: [Number], 
        required: true,
    },
    city: {
        type: String,
        required: true,
    }
}, { timestamps: true });

module.exports = mongoose.model('Marker', MarkermapSchema);
