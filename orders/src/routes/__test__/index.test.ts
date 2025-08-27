import request from "supertest";
import { app } from "../../app";
import mongoose from "mongoose";
import { Ticket } from "../../models/ticket";
import { Order } from "../../models/order";
import { OrderStatus } from "@coticket/commoncode";

it("fetches orders for a particular user", async () => {
  // Create a ticket
  const ticket = Ticket.build({
    title: "concert",
    price: 20,
    id: new mongoose.Types.ObjectId().toHexString(),
  });
  await ticket.save();

  // Create an order as User #1
  const userOne = global.signin();
  await request(app)
    .post("/api/orders")
    .set("Cookie", userOne)
    .send({ ticketId: ticket.id })
    .expect(201);

  // Create another order as User #2
  const userTwo = global.signin();
  await request(app)
    .post("/api/orders")
    .set("Cookie", userTwo)
    .send({ ticketId: ticket.id })
    .expect(201);

  // Fetch orders for User #1
  const response = await request(app)
    .get("/api/orders")
    .set("Cookie", userOne)
    .expect(200);

  expect(response.body.length).toEqual(1);
  expect(response.body[0].ticket.id).toEqual(ticket.id);
});
