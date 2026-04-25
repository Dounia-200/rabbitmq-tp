const amqp = require("amqplib");

async function sendMessage() {
    const connection = await amqp.connect("amqp://localhost:5672");
    const channel = await connection.createChannel();

    const queue = "file_attente1";
    const msg = "Bonjour le monde";

    await channel.assertQueue(queue);

    channel.sendToQueue(queue, Buffer.from(msg));

    console.log(" [x] Envoyé :", msg);

    setTimeout(() => {
        connection.close();
        process.exit(0);
    }, 500);
}

sendMessage();