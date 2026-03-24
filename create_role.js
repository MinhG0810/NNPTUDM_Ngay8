const mongoose = require('mongoose');
const roleModel = require('./schemas/roles');

async function createRole() {
    try {
        await mongoose.connect('mongodb://localhost:27017/NNPTUD-S3');
        console.log("Connected to MongoDB");

        // Check if role 'user' exists
        let userRole = await roleModel.findOne({ name: 'user' });
        if (!userRole) {
            userRole = await roleModel.create({ name: 'user', description: 'Default user role' });
            console.log("Created role 'user':", userRole._id);
        } else {
            console.log("Role 'user' already exists:", userRole._id);
        }
        
    } catch (err) {
        console.error("Error creating role:", err);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from MongoDB");
    }
}

createRole();
