export enum OrderStatus {
  //when the order has been created but the ticket
  // it is tryingo to order has not bee reserved
  Created = "created",

  // the ticket the order is trying to reserve has
  // already been reserverd, or when the user has cancelled the order
  // the order expires before payment
  Cancelled = "cancelled",

  // the order has successfully reserved the ticket
  AwaitingPayment = "awaiting:payment",

  // the order has reserved the ticket and the user has
  // provided payment successfully
  Complete = "complete",
}
