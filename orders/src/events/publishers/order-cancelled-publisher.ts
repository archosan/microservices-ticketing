import {
  OrderCancelledEvent,
  OrderStatus,
  Publisher,
  Subjects,
} from "@coticket/commoncode";

export class OrderCancelledPublisher extends Publisher<OrderCancelledEvent> {
  subject: Subjects.OrderCancelled = Subjects.OrderCancelled;
}
