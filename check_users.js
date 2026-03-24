const mongoose = require('mongoose');
const userModel = require('./schemas/users'); // Ensure path is correct

async function checkUsers() {
    try {
        await mongoose.connect('mongodb://localhost:27017/NNPTUD-S3');
        console.log("Connected to MongoDB");

        const users = await userModel.find({});
        console.log(`Found ${users.length} users in the database.`);
        if (users.length > 0) {
            console.log("Sample users:");
            users.slice(0, 10).forEach(u => console.log(u.username, u.email));
        }
    } catch (err) {
        console.error("Error clearing users:", err);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from MongoDB");
    }
}

checkUsers();
