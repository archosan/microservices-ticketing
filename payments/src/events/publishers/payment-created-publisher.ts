import { PaymentCreatedEvent, Publisher, Subjects } from "@coticket/commoncode";

export class PaymentCreatedPublisher extends Publisher<PaymentCreatedEvent> {
  subject: Subjects.PaymentCreated = Subjects.PaymentCreated;

  async publish(data: PaymentCreatedEvent["data"]): Promise<void> {
    // Logic to publish the event, e.g., using a message broker
    console.log(`Publishing payment created event for order ${data.orderId}`);
    await super.publish(data);
  }
}
