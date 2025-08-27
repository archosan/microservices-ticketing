import { Listener, Subjects, OrderCancelledEvent } from "@coticket/commoncode";
import { queueGroupName } from "./queue-group-name";
import { Message } from "node-nats-streaming";
import { TicketUpdatedPublisher } from "../publishers/ticket-updated-publisher";
import { Ticket } from "../../models/ticket";

export class OrderCancelledListener extends Listener<OrderCancelledEvent> {
  readonly subject: Subjects.OrderCancelled = Subjects.OrderCancelled;
  queueGroupName = queueGroupName;

  async onMessage(data: OrderCancelledEvent["data"], msg: Message) {
    const { id, ticket } = data;

    // Find the ticket by ID
    const ticketToUpdate = await Ticket.findById(ticket.id);

    if (!ticketToUpdate) {
      throw new Error("Ticket not found");
    }

    // Clear the orderId field
    ticketToUpdate.set({ orderId: undefined });
    await ticketToUpdate.save();

    await new TicketUpdatedPublisher(this.client).publish({
      id: ticketToUpdate.id,
      version: ticketToUpdate.version,
      title: ticketToUpdate.title,
      price: ticketToUpdate.price,
      userId: ticketToUpdate.userId,
      orderId: ticketToUpdate.orderId, // This will be undefined now
    });

    // Acknowledge the message
    msg.ack();
  }
}
