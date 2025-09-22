const Admin = require('../models/admin.Models'); 
const bcrypt = require('bcryptjs');

const createSuperAdmin = async () => {
    const superAdminEmail = 'superadmin@tri-fako.com';

    const existingSuperAdmin = await Admin.findOne({ email: superAdminEmail });

    if (!existingSuperAdmin) {

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('123456', salt);

        const superAdmin = new Admin({
            name: 'Super',
            surname: 'Admin',
            email: superAdminEmail,
            password: hashedPassword, 
            phone: '+261320000000',
            role: 'superadmin'
        });

        await superAdmin.save();
        console.log('Super admin créé automatiquement');
    } else {
        console.log('efa mi existe le super admin zala ');
    }
};

module.exports = createSuperAdmin;
