import { Publisher, Subjects, TicketCreatedEvent } from "@coticket/commoncode";

export class TicketCreatedPublisher extends Publisher<TicketCreatedEvent> {
  subject: Subjects.TicketCreated = Subjects.TicketCreated;
}
