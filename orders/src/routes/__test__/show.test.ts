import request from "supertest";
import { app } from "../../app";
import { Ticket } from "../../models/ticket";

import mongoose from "mongoose";

it("fetches the order", async () => {
  // Create a ticket
  const ticket = Ticket.build({
    title: "concert",
    price: 20,
    id: new mongoose.Types.ObjectId().toHexString(),
  });
  await ticket.save();

  // Make a request to create an order with the ticket
  const user = global.signin();
  const response = await request(app)
    .post("/api/orders")
    .set("Cookie", user)
    .send({ ticketId: ticket.id })
    .expect(201);

  // Fetch the order
  const orderResponse = await request(app)
    .get(`/api/orders/${response.body.id}`)
    .set("Cookie", user)
    .expect(200);

  expect(orderResponse.body.id).toEqual(response.body.id);
  expect(orderResponse.body.ticket.id).toEqual(ticket.id);
});
