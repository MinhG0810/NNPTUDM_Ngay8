const mongoose = require('mongoose');
const userModel = require('./schemas/users'); 

async function checkAllUsers() {
    try {
        await mongoose.connect('mongodb://localhost:27017/NNPTUD-S3');
        const users = await userModel.find({});
        console.log(`There are ${users.length} users in DB.`);
        if (users.length > 0) {
            console.log("Sample Usernames:", users.slice(0, 15).map(u => u.username).join(", "));
        }
    } catch (err) {
        console.error(err);
    } finally {
        await mongoose.disconnect();
    }
}

checkAllUsers();
