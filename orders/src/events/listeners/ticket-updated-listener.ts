import { Message } from "node-nats-streaming";
import { Subjects, Listener, TicketUpdatedEvent } from "@coticket/commoncode";
import { Ticket } from "../../models/ticket";
import { queueGroupName } from "./queue-group-name";

export class TicketUpdatedListener extends Listener<TicketUpdatedEvent> {
  subject: Subjects.TicketUpdated = Subjects.TicketUpdated;
  queueGroupName = queueGroupName;

  async onMessage(data: TicketUpdatedEvent["data"], msg: Message) {
    const { id, title, price } = data;

    // Find the ticket by id
    const ticket = await Ticket.findByEvent({
      id,
      version: data.version,
    });
    if (!ticket) {
      throw new Error("Ticket not found");
    }

    // Update the ticket's properties
    ticket.set({ title, price });
    await ticket.save();

    // Acknowledge the message
    msg.ack();
  }
}
