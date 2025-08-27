import {
  Listener,
  OrderCancelledEvent,
  OrderStatus,
  Subjects,
} from "@coticket/commoncode";
import { Message } from "node-nats-streaming";
import { queueGroupName } from "./queue-group-name";
import { Order } from "../../models/order";

export class OrderCancelledListener extends Listener<OrderCancelledEvent> {
  subject: Subjects.OrderCancelled = Subjects.OrderCancelled;
  queueGroupName = queueGroupName;

  async onMessage(data: OrderCancelledEvent["data"], msg: Message) {
    const {
      id,
      version,
      ticket: { price },
    } = data;

    // Find the order that has been cancelled
    const order = await Order.findOne({
      _id: id,
      version: version - 1, // Ensure we are looking for the previous version
    });

    if (!order) {
      throw new Error("Order not found");
    }

    // Update the order status to cancelled
    order.set({
      status: OrderStatus.Cancelled,
    });

    await order.save();

    msg.ack();
  }
}
