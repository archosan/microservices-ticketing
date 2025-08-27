import { Listener, OrderCreatedEvent, Subjects } from "@coticket/commoncode";
import { Message } from "node-nats-streaming";
import { queueGroupName } from "./queue-group-name";
import { Order } from "../../models/order";

export class OrderCreatedListener extends Listener<OrderCreatedEvent> {
  subject: Subjects.OrderCreated = Subjects.OrderCreated;
  queueGroupName = queueGroupName;

  async onMessage(data: OrderCreatedEvent["data"], msg: Message) {
    const {
      id,
      status,
      version,
      userId,
      ticket: { price },
    } = data;

    const order = Order.build({
      id,
      status,
      version,
      userId,
      price,
    });

    await order.save();

    msg.ack();
  }
}
