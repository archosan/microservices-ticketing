import { Listener, OrderCreatedEvent, Subjects } from "@coticket/commoncode";
import { queueGroupName } from "./queue-group-name";
import { Message } from "node-nats-streaming";
import { Ticket } from "../../models/ticket";
import { TicketUpdatedPublisher } from "../publishers/ticket-updated-publisher";

export class OrderCreatedListener extends Listener<OrderCreatedEvent> {
  readonly subject: Subjects.OrderCreated = Subjects.OrderCreated;
  queueGroupName = queueGroupName;

  async onMessage(data: OrderCreatedEvent["data"], msg: Message) {
    const { id, ticket } = data;

    // Find the ticket by ID
    const ticketToUpdate = await Ticket.findById(ticket.id);

    if (!ticketToUpdate) {
      throw new Error("Ticket not found");
    }

    // Update the ticket's orderId field
    ticketToUpdate.set({ orderId: id });
    await ticketToUpdate.save();

    await new TicketUpdatedPublisher(this.client).publish({
      id: ticketToUpdate.id,
      version: ticketToUpdate.version,
      title: ticketToUpdate.title,
      price: ticketToUpdate.price,
      userId: ticketToUpdate.userId,
      orderId: ticketToUpdate.orderId, // Include orderId in the published event
    });

    // Acknowledge the message
    msg.ack();
  }
}
