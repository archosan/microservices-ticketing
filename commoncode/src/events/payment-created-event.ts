import { Subjects } from "./subjects";

export interface PaymentCreatedEvent {
  subject: Subjects.PaymentCreated;

  data: {
    id: string; // Payment ID
    orderId: string; // Order ID associated with the payment
    stripeId: string; // Stripe charge ID
  };
}
