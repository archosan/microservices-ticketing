import request from "supertest";
import { app } from "../../app";
import { natsWrapper } from "../../nats-wrapper";
import mongoose from "mongoose";
import { Ticket } from "../../models/ticket";

it("returns a 404 if the ticket is not found", async () => {
  const id = "60c72b2f9b1d8c001c8e4f5a"; // Example ObjectId
  const response = await request(app).put(`/api/tickets/${id}`).send({
    title: "Updated Concert",
    price: 30,
  });
  expect(response.status).toEqual(404);
  expect(response.body.errors[0].message).toEqual("Ticket not found");
});

it("returns a 401 if the user is not authenticated", async () => {
  const id = "60c72b2f9b1d8c001c8e4f5a"; // Example ObjectId
  const response = await request(app).put(`/api/tickets/${id}`).send({
    title: "Updated Concert",
    price: 30,
  });
  expect(response.status).toEqual(401);
});
it("returns a 401 if the user does not own the ticket", async () => {
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "Concert",
      price: 20,
    });
  await request(app)
    .put(`/api/tickets/${response.body.id}`)
    .set("Cookie", global.signin())
    .send({
      title: "Updated Concert",
      price: 30,
    })
    .expect(401);
});
it("returns a 400 if the user provides an invalid title or price", async () => {
  const response = await request(app)
    .put("/api/tickets/60c72b2f9b1d8c001c8e4f5a") // Example ObjectId
    .set("Cookie", global.signin())
    .send({
      title: "",
      price: -10,
    });
  expect(response.status).toEqual(400);
  expect(response.body.errors[0].message).toEqual("Invalid title or price");
});
it("updates the ticket provided valid inputs", async () => {
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "Concert",
      price: 20,
    });
  const updatedResponse = await request(app)
    .put(`/api/tickets/${response.body.id}`)
    .set("Cookie", global.signin())
    .send({
      title: "Updated Concert",
      price: 30,
    });

  const ticketResponse = await request(app)
    .get(`/api/tickets/${response.body.id}`)
    .set("Cookie", global.signin())
    .send();
  expect(updatedResponse.status).toEqual(200);
  expect(ticketResponse.body.title).toEqual("Updated Concert");
  expect(ticketResponse.body.price).toEqual(30);
});

it("publishes an event", async () => {
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "Concert",
      price: 20,
    });
  await request(app)
    .put(`/api/tickets/${response.body.id}`)
    .set("Cookie", global.signin())
    .send({
      title: "Updated Concert",
      price: 30,
    })
    .expect(200);
  expect(natsWrapper.client.publish).toHaveBeenCalled();
});

it("rejects updates if the ticket is reserved", async () => {
  const response = await request(app)
    .post("/api/tickets")
    .set("Cookie", global.signin())
    .send({
      title: "Concert",
      price: 20,
    });

  const orderId = new mongoose.Types.ObjectId().toHexString();

  const ticket = await Ticket.findById(response.body.id);
  ticket!.set({ orderId });
  await ticket!.save();

  // Simulate a reserved ticket by setting an orderId
  const ticketId = response.body.id;
  await request(app)
    .put(`/api/tickets/${ticketId}`)
    .set("Cookie", global.signin())
    .send({
      title: "Updated Concert",
      price: 30,
    })
    .expect(400);
});
