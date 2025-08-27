import { Publisher, Subjects, TicketUpdatedEvent } from "@coticket/commoncode";

export class TicketUpdatedPublisher extends Publisher<TicketUpdatedEvent> {
  readonly subject = Subjects.TicketUpdated;
}
