const Admin = require('../models/admin.Models');

const getAlladmins = async (req, res) => {
  try {
    const admins = await Admin.find();
    res.status(200).json({ admins: admins });
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la récupération des utilisateurs', error: err });
  }
};

// mampiasa put 
const updateAdmin = async (req, res) => {
  try {
    // const { id } = req.params; bonne pratique 
    const { name, surname, email, password, passwordConfirm, phone } = req.body;

    const updatedAdmin = await Admin.findByIdAndUpdate(
      req.params.id,
      { name, surname, email, password, passwordConfirm, phone },
      { new: true }
    );

    if (!updatedAdmin) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json(updatedAdmin);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la mise à jour de l'utilisateur", error: err });
  }
};


const deleteAdmmin = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedAdmin = await Admin.findByIdAndDelete(id);

    if (!deletedAdmin) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json({ message: 'Utilisateur supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la suppression de l'utilisateur", error: err });
  }
};

module.exports = {
  getAlladmins,
  updateAdmin,
  deleteAdmmin,
};
