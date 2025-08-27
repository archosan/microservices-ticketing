import {
  OrderCreatedEvent,
  OrderStatus,
  Publisher,
  Subjects,
} from "@coticket/commoncode";

export class OrderCreatedPublisher extends Publisher<OrderCreatedEvent> {
  subject: Subjects.OrderCreated = Subjects.OrderCreated;
}
