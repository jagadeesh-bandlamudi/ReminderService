const sender = require('../config/emailConfig');

const sendBasicEmail = async (mailFrom, mailTo, mailSubject, mailBody) => {
    try {
        const response = await sender.sendMail({
            from: mailFrom,
            to: mailTo,
            subject: mailSubject,
            text: mailBody
        });

        console.log('Email sent successfully:', response.messageId);

        return response;

    } catch (error) {
        console.log('Error while sending email:', error.message);
        throw error;
    }
};

module.exports = {
    sendBasicEmail
};