import Queue from "bull";
import { ExpirationCompletePublisher } from "../events/publishers/expiration-complete-publisher";
import { natsWrapper } from "../nats-wrapper";

interface Payload {
  orderId: string;
}

export const EXPIRATION_QUEUE_NAME = "order-expiration";

const expirationQueue = new Queue<Payload>(EXPIRATION_QUEUE_NAME, {
  redis: {
    host: process.env.REDIS_HOST,
    port: parseInt(process.env.REDIS_PORT || "6379", 10),
  },
});

expirationQueue.process(async (job) => {
  const { orderId } = job.data;
  console.log(`Processing expiration for order: ${orderId}`);

  new ExpirationCompletePublisher(natsWrapper.client).publish({
    orderId,
  });
});

export { expirationQueue };
