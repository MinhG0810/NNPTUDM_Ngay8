const mongoose = require('mongoose');
const roleModel = require('./schemas/roles');

async function checkRoles() {
    try {
        await mongoose.connect('mongodb://localhost:27017/NNPTUD-S3');
        console.log("Connected to MongoDB");

        const roles = await roleModel.find({});
        console.log(`Found ${roles.length} roles in the database.`);
        if (roles.length > 0) {
            console.log("Sample roles:");
            roles.slice(0, 10).forEach(u => console.log(u.name));
        }
    } catch (err) {
        console.error("Error clearing users:", err);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from MongoDB");
    }
}

checkRoles();
