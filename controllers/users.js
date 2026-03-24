let userModel = require("../schemas/users");
let roleModel = require("../schemas/roles");
let bcrypt = require('bcrypt');
let exceljs = require('exceljs');
let crypto = require('crypto');
let mailHandler = require('../utils/mailHandler');

module.exports = {
    CreateAnUser: async function (username, password, email, role,session,
        fullName, avatarUrl, status, loginCount
    ) {
        let newUser = new userModel({
            username: username,
            password: password,
            email: email,
            fullName: fullName,
            avatarUrl: avatarUrl,
            status: status,
            role: role,
            loginCount: loginCount
        })
        await newUser.save({session});
        return newUser;
    },
    FindUserByUsername: async function (username) {
        return await userModel.findOne({
            isDeleted: false,
            username: username
        })
    }, FindUserByEmail: async function (email) {
        return await userModel.findOne({
            isDeleted: false,
            email: email
        })
    },
    FindUserByToken: async function (token) {
        let result =  await userModel.findOne({
            isDeleted: false,
            forgotPasswordToken: token
        })
        if(result.forgotPasswordTokenExp>Date.now()){
            return result;
        }
        return false
    },
    CompareLogin: async function (user, password) {
        if (bcrypt.compareSync(password, user.password)) {
            user.loginCount = 0;
            await user.save()
            return user;
        }
        user.loginCount++;
        if (user.loginCount == 3) {
            user.lockTime = new Date(Date.now() + 24 * 60 * 60 * 1000);
            user.loginCount = 0;
        }
        await user.save()
        return false;
    },
    GetUserById: async function (id) {
        try {
            let user = await userModel.findOne({
                _id: id,
                isDeleted: false
            }).populate('role')
            return user;
        } catch (error) {
            return false;
        }
    },
    ImportUsers: async function (filePath) {
        let workbook = new exceljs.Workbook();
        await workbook.xlsx.readFile(filePath);
        let worksheet = workbook.worksheets[0]; // Get the first worksheet
        
        // Find the 'user' role
        let userRole = await roleModel.findOne({ name: 'user' });
        if (!userRole) throw new Error("Role 'user' not found in database.");

        let importedUsers = [];

        // Iterate over rows. Assuming Row 1 is header (username, email)
        worksheet.eachRow(async function(row, rowNumber) {
            if (rowNumber === 1) return; // Skip header

            let username = row.getCell(1).value;
            let email = row.getCell(2).value;

            if (username && email) {
                // Generate random 16 character password
                let password = crypto.randomBytes(8).toString('hex');
                
                // Construct the user object
                let newUser = new userModel({
                    username: username,
                    password: password,
                    email: email,
                    role: userRole._id
                });
                
                try {
                    await newUser.save();
                    importedUsers.push(username);
                    
                    // Send email with the generated password
                    await mailHandler.sendPasswordMail(email, username, password);
                } catch (err) {
                    console.log(`Failed to import user ${username}:`, err.message);
                }
            }
        });
        
        return importedUsers;
    }
}