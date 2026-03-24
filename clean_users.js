const mongoose = require('mongoose');
const userModel = require('./schemas/users'); // Ensure path is correct

async function clearTestUsers() {
    try {
        await mongoose.connect('mongodb://localhost:27017/NNPTUD-S3');
        console.log("Connected to MongoDB");

        // We want to delete users whose username starts with 'user' and is followed by 2 digits
        // Or simpler: delete everything from user01 to user99
        const result = await userModel.deleteMany({
            username: { $regex: /^user\d{2}$/ }
        });

        console.log(`Deleted ${result.deletedCount} test users from the database.`);
    } catch (err) {
        console.error("Error clearing users:", err);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from MongoDB");
    }
}

clearTestUsers();
