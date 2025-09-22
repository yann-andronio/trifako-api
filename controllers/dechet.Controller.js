const Dechet = require('../models/dechet.Models');

// alaigna doc 1 fogna (maka dechet)
const getDechets = async (req, res) => {
    try {
        let dechets = await Dechet.findOne();
        if (!dechets) {
            dechets = await Dechet.create({ plastique: 0, papier: 0, organique: 0 });
        }
        const total = dechets.plastique + dechets.papier + dechets.organique;
        res.status(200).json({
            plastique: dechets.plastique,
            papier: dechets.papier,
            organique: dechets.organique,
            total
        });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la récupération des déchets', error });
    }
};

const updateDechetsincrement = async (req, res) => {
    try {
        const { plastique = 0, papier = 0, organique = 0 } = req.body;

        let dechets = await Dechet.findOne();
        if (!dechets) {
            dechets = await Dechet.create({ plastique: 0, papier: 0, organique: 0 });
        }

        dechets.plastique += plastique;
        dechets.papier += papier;
        dechets.organique += organique;

        await dechets.save();

        const total = dechets.plastique + dechets.papier + dechets.organique;

        res.status(200).json({
            message: 'Déchets mis à jour (incrémentation)',
            plastique: dechets.plastique,
            papier: dechets.papier,
            organique: dechets.organique,
            total
        });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la mise à jour des déchets', error });
    }
};

const incrementDechetByType = async (type) => {
    try {
        const typesValid = ["plastique", "papier", "organique"];

        if (!typesValid.includes(type)) {
            console.log("⚠️ Type de déchet inconnu :", type);
            return;
        }

        let dechets = await Dechet.findOne();
        if (!dechets) {
            dechets = await Dechet.create({ plastique: 0, papier: 0, organique: 0 });
        }

        dechets[type] += 1; // Incrémente seulement ce type
        await dechets.save();

        console.log(`✅ Incrémenté: ${type} = ${dechets[type]}`);
    } catch (error) {
        console.error("❌ Erreur lors de l'incrémentation :", error);
    }
};
module.exports = {
    getDechets,
    updateDechetsincrement,
    incrementDechetByType
};
