const markermap = require('../models/markermap.Models');


const getMarkers = async (req, res) => {
    try {
        const markers = await markermap.find();
        res.status(200).json(markers);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération des marqueurs", error });
    }
};

const addMarker = async (req, res) => {
    try {
        const { position, city } = req.body;
        const marker = new markermap({ position, city });
        await marker.save();
        res.status(201).json(marker);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de l'ajout du marqueur", error });
    }
};

const deleteMarker = async (req, res) => {
    try {
        const { id } = req.params;
        await markermap.findByIdAndDelete(id);
        res.status(200).json({ message: 'Marqueur supprimé' });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la suppression', error });
    }
};

module.exports = {
    addMarker,
    getMarkers,
    deleteMarker
};
