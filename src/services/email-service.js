const sender = require('../config/emailConfig');
const TicketRepository = require('../repository/ticket-repository');
const repo = new TicketRepository();

// sending basic email like this 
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

const fetchPendingEmails = async (timestamp) => {
    try {   
        const response = await repo.get({status:"PENDING"});
        return response;
    } catch (error) {
        console.log(error);
    }
};

const createNotification = async (data) => {
    try {
        const notificationData = {
            subject: data.subject,
            content: data.content,
            recepientEmail: data.recepientEmail || data.recipientEmail,
            notificationTime: data.notificationTime
        };

        if (!notificationData.recepientEmail) {
            throw new Error('Recipient email is missing from RabbitMQ payload');
        }

        const response = await repo.create(notificationData);

        console.log('Notification ticket created successfully:', response.id);

        return response;

    } catch (error) {
        console.log('Error creating notification:', error);
        throw error;
    }
};

const updateTicket = async (ticketId,data) => {
    try {
        const response = await repo.update(ticketId,data);
        return response;
    } catch (error) {
        console.log(error);
    }
}

// Function to subscribe to and handle different events
const subscribeEvents = async (payload) => {

    // Get the service name from the payload
    let service = payload.service;

    // Get the actual data from the payload
    let data = payload.data;

    // Check which service event needs to be executed
    switch (service) {

        // Handle CREATE_TICKET event
        case 'CREATE_TICKET':
            // Create a notification using the received data
            await createNotification(data);
            break;

        // Handle SEND_BASIC_MAIL event
        case 'SEND_BASIC_MAIL':
            // Send a basic email using the received data
            await sendBasicEmail(data);
            break;

        // Handle invalid or unknown events
        default:
            console.log('No valid event received');
            break;
    }
};

// Export functions so they can be used in other files
module.exports = {
    sendBasicEmail,
    fetchPendingEmails,
    createNotification,
    updateTicket,
    subscribeEvents
};


