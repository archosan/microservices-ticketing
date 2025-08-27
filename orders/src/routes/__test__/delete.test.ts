import request from "supertest";
import { app } from "../../app";
import { Order } from "../../models/order";
import { OrderStatus } from "@coticket/commoncode";
import { natsWrapper } from "../../nats-wrapper";
import { Ticket } from "../../models/ticket";
import mongoose from "mongoose";

it("marks an order as cancelled", async () => {
  // Create a ticket
  const ticket = Ticket.build({
    id: new mongoose.Types.ObjectId().toHexString(),
    title: "concert",
    price: 20,
  });
  await ticket.save();

  // Create an order
  const user = global.signin();
  const orderResponse = await request(app)
    .post("/api/orders")
    .set("Cookie", user)
    .send({ ticketId: ticket.id })
    .expect(201);

  // Cancel the order
  const cancelResponse = await request(app)
    .delete(`/api/orders/${orderResponse.body.id}`)
    .set("Cookie", user)
    .send({
      status: OrderStatus.Cancelled,
    })
    .expect(204);

  // Check if the order was cancelled
  const cancelledOrder = await Order.findById(orderResponse.body.id);

  expect(cancelledOrder!.status).toEqual(OrderStatus.Cancelled);
});

it("emits an order cancelled event", async () => {
  // Create a ticket
  const ticket = Ticket.build({
    id: new mongoose.Types.ObjectId().toHexString(),
    title: "concert",
    price: 20,
  });
  // Create an order
  const user = global.signin();
  const orderResponse = await request(app)
    .post("/api/orders")
    .set("Cookie", user)
    .send({ ticketId: ticket.id })
    .expect(201);

  // Cancel the order
  await request(app)
    .delete(`/api/orders/${orderResponse.body.id}`)
    .set("Cookie", user)
    .send({
      status: OrderStatus.Cancelled,
    })
    .expect(204);

  expect(natsWrapper.client.publish).toHaveBeenCalled();
});
