// Import amqplib to connect with RabbitMQ
const amqplib = require('amqplib');

// Import RabbitMQ URL and Exchange Name from serverConfig
const { MESSAGE_BROKER_URL, EXCHANGE_NAME } = require('../config/serverConfig');

// Function to create a RabbitMQ channel
const createChannel = async () => {
    try {
        // Connect to RabbitMQ server using the URL
        const connection = await amqplib.connect(MESSAGE_BROKER_URL);

        // Create a channel using the established connection
        const channel = await connection.createChannel();

        // Create or verify a direct exchange
        await channel.assertExchange(EXCHANGE_NAME, 'direct', false);

        // Return the channel so it can be used to send or receive messages
        return channel;

    } catch (error) {
        
        throw error;
    }
}

// Function to subscribe to messages from RabbitMQ
const subscribeMessage = async (channel, service, binding_key) => {
    try {
        // Create a queue for receiving messages
        const applicationQueue = await channel.assertQueue('REMINDER_QUEUE');

        // Bind the queue to the exchange using the binding key
        // This connects the queue with the exchange
        await channel.bindQueue(
            applicationQueue.queue,
            EXCHANGE_NAME,
            binding_key
        );

       channel.consume(applicationQueue.queue, msg => {
        
            if (!msg) return;

            // Convert received message into string
            const message = msg.content.toString();

            console.log('Received data');
            console.log(message);

            // Convert JSON string into JavaScript object
            const payload = JSON.parse(msg.content.toString());

            // Pass received payload to service layer
            service(payload);

            // Acknowledge message after successful processing
            channel.ack(msg);

    });

    } catch (error) {
        throw error;
    }
}

// Function to publish a message to RabbitMQ
const publishMessage = async (channel, binding_key, message) => {
    try {
        // Check whether the queue exists or create it
        await channel.assertQueue('QUEUE_NAME');

        // Publish the message to the exchange
        // EXCHANGE_NAME specifies the exchange
        // binding_key specifies the routing key
        // Buffer.from() converts the message into a Buffer
        channel.publish(
            EXCHANGE_NAME,
            binding_key,
            Buffer.from(message)
        );

    } catch (error) {
        // Throw the error if publishing fails
        throw error;
    }
}

module.exports = {
    createChannel,
    subscribeMessage,
    publishMessage
}