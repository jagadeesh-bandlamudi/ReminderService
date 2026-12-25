const express = require('express');
const bodyParser = require('body-parser');

const { PORT, EMAIL_ID } = require('./config/serverConfig');

const { sendBasicEmail } = require('./services/email-service');

const setupAndStartServer = () => {
    const app = express();

    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));

    app.listen(PORT, async () => {
        console.log(`Server started at port ${PORT}`);

        try {
            await sendBasicEmail(
                EMAIL_ID,
                'jagadishbandlamudi78@gmail.com',
                'This is a testing email',
                'Hey, how are you? I hope you like the support.'
            );
        } catch (error) {
            console.log('Email sending failed:', error.message);
        }
    });
};

setupAndStartServer();