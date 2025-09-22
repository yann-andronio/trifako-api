const User = require('../models/user.Models');

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();

        let totalMontant = 0;
        let totalRetraits = 0;

        users.forEach(user => {
            if (user.retraits && user.retraits.length > 0) {
                totalRetraits += user.retraits.length;
                totalMontant += user.retraits.reduce((acc, retrait) => acc + retrait.montant, 0);
            }
        });

        res.status(200).json({  users,  totalMontant,  totalRetraits,  totalUsers: users.length });
    } catch (err) {
        res.status(500).json({ message: 'Erreur récupération', error: err });
    }
};

const updateUser = async (req, res) => {
    try {
        //  mauvais pratique  : afaka piratena hacker par injection sql 
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedUser) return res.status(404).json({ message: 'Utilisateur non trouvé' });

        res.status(200).json(updatedUser);
    } catch (err) {
        res.status(400).json({ message: 'Erreur mise à jour', error: err });
    }
};

const deleteUser = async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        if (!deletedUser) return res.status(404).json({ message: 'Utilisateur non trouvé' });

        res.status(200).json({ message: 'Utilisateur supprimé' });
    } catch (err) {
        res.status(500).json({ message: 'Erreur suppression', error: err });
    }
};


const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });

        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ message: 'Erreur récupération', error: err });
    }
};

module.exports = { getAllUsers, updateUser, deleteUser, getUserById };
