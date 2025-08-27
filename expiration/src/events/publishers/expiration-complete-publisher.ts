import {
  Subjects,
  Publisher,
  ExpirationCompleteEvent,
} from "@coticket/commoncode";

export class ExpirationCompletePublisher extends Publisher<ExpirationCompleteEvent> {
  subject: Subjects.ExpirationComplete = Subjects.ExpirationComplete;
}
