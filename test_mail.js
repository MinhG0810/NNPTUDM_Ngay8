const mailHandler = require('./utils/mailHandler');

async function testSingleMail() {
    try {
        console.log("Sending test mail...");
        await mailHandler.sendPasswordMail('test@example.com', 'testuser', '123456');
        console.log("Mail sent successfully!");
    } catch (err) {
        console.error("Mail sending failed:", err);
    }
}

testSingleMail();
