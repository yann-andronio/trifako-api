const Admin = require('../models/admin.Models');
const User = require('../models/user.Models');
const bcrypt = require('bcryptjs');

const registeradmin = async (req, res) => {
    try {
        const { name, surname, email, password, passwordConfirm, phone, role } = req.body;

        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin) {
            return res.status(400).json({ message: "Efa miasa io mail io." });
        }

        // Hashage hoan mdp
        //salt: chaîne aléatoire ampina @ mdp alohan hashage 
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newAdmin = new Admin({
            name,
            surname,
            email,
            password: hashedPassword,
            passwordConfirm: hashedPassword,
            phone,
            role: role || 'admin',
        });

        await newAdmin.save();
        res.status(201).json({ message: "Inscription réussie", admin: newAdmin });

    } catch (err) {
        res.status(500).json({ message: "Erreur lors de l'inscription", error: err });
    }
};

const registerUser = async (req, res) => {
    try {
        const { nom, prenom, email, password, telephone } = req.body;

        const exist = await User.findOne({ email });
        if (exist) {
            return res.status(400).json({ message: 'Email déjà utilisé' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({ nom, prenom, email, password: hashedPassword, telephone });
        res.status(201).json({ message: 'Utilisateur créé', user: newUser });
    } catch (err) {
        res.status(500).json({ message: 'Erreur serveur', error: err });
    }
};

const loginadmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });

        if (!admin) {
            return res.status(404).json({ message: "Administrateur non trouvé" });
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Mot de passe incorrect" });
        }
        
        // if (admin.password !== password) {
        //     return res.status(401).json({ message: "Mot de passe incorrect" });
        // }

        res.status(200).json({
            message: "Connexion réussie",
            admin: {
                id: admin._id,
                name: admin.name,
                surname: admin.surname,
                email: admin.email,
                phone: admin.phone,
                role: admin.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la connexion", error });
    }
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;


        const user = await User.findOne({ email, password });
        if (!user) {
            return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
        }

        // if (admin.password !== password) {
        //     return res.status(401).json({ message: "Mot de passe incorrect" });
        // }
        
        return res.status(200).json({
            message: 'Connexion réussie',
            user: {
                id: user._id,
                nom: user.nom,
                prenom: user.prenom,
                email: user.email,
                dechets: user.dechets,
                wallet: user.wallet || 0,
                telephone: user.telephone || '',
            }
        });
    } catch (error) {
        console.error('[Login Error]', error);
        return res.status(500).json({ message: 'Erreur serveur lors de la connexion.' });
    }
};




module.exports = {
    registeradmin,
    loginadmin,
    registerUser,
    loginUser
};


