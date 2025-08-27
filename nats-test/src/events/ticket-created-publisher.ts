import { Publisher } from "../../../commoncode/src/events/base-publisher";
import { TicketCreatedEvent } from "../../../commoncode/src/events/ticket-created-event";
import { Subjects } from "../../../commoncode/src/events/subjects";
import { Stan } from "node-nats-streaming";

export class TicketCreatedPublisher extends Publisher<TicketCreatedEvent> {
  readonly subject: Subjects.TicketCreated = Subjects.TicketCreated;

  constructor(client: Stan) {
    super(client);
  }
}
