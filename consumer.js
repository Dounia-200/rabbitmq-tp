const amqp = require("amqplib");

async function receiveMessage() {
    const connection = await amqp.connect("amqp://localhost:5672");
    const channel = await connection.createChannel();

    const queue = "file_attente1";

    await channel.assertQueue(queue);

    channel.consume(queue, (msg) => {
        console.log(" [x] Received:", msg.content.toString());
        channel.ack(msg);
    });
}

receiveMessage();