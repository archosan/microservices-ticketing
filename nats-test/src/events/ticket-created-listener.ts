import { Listener } from "../../../commoncode/src/events/base-listener";
import { Message } from "node-nats-streaming";
import { TicketCreatedEvent } from "../../../commoncode/src/events/ticket-created-event";
import { Subjects } from "../../../commoncode/src/events/subjects";

export class TicketCreatedListener extends Listener<TicketCreatedEvent> {
  readonly subject: Subjects.TicketCreated = Subjects.TicketCreated;
  queueGroupName = "payments-service";

  onMessage(data: TicketCreatedEvent["data"], msg: Message) {
    console.log("Event data:", data);

    msg.ack();
  }
}
