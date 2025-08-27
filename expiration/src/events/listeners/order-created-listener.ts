import { Listener, OrderCreatedEvent, Subjects } from "@coticket/commoncode";
import { queueGroupName } from "./queue-group-name";
import { Message } from "node-nats-streaming";
import { expirationQueue } from "../../queues/expiration-queue";

export class OrderCreatedListener extends Listener<OrderCreatedEvent> {
  subject: Subjects.OrderCreated = Subjects.OrderCreated;
  queueGroupName = queueGroupName;

  async onMessage(data: OrderCreatedEvent["data"], msg: Message) {
    console.log("Order Created Event Received:", data);

    await expirationQueue.add(
      {
        orderId: data.id,
      },
      {
        delay: new Date(data.expiresAt).getTime() - new Date().getTime(),
      }
    );

    msg.ack();
  }
}
