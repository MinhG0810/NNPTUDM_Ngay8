const mongoose = require('mongoose');
const userController = require('./controllers/users');

async function testImport() {
    try {
        await mongoose.connect('mongodb://localhost:27017/NNPTUD-S3');
        console.log("Connected to DB.");

        console.log("Starting import...");
        const result = await userController.ImportUsers('danh_sach_99_user.xlsx');
        console.log("Import success, result:", result);
    } catch (err) {
        console.error("Test import failed:", err);
    } finally {
        await mongoose.disconnect();
    }
}

testImport();
