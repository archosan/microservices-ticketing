import { OrderCancelledListener } from "../order-cancelled-listener";
import { natsWrapper } from "../../../nats-wrapper";
import { OrderCancelledEvent, OrderStatus } from "@coticket/commoncode";
import { Ticket } from "../../../models/ticket";
import mongoose from "mongoose";
import { Message } from "node-nats-streaming";

const setup = async () => {
  const listener = new OrderCancelledListener(natsWrapper.client);

  const orderId = new mongoose.Types.ObjectId().toHexString(); // Create a new orderId
  const ticket = Ticket.build({
    title: "concert",
    price: 20,
    userId: "123",
  });

  ticket.set({ orderId }); // Set an initial orderId
  await ticket.save();

  const data: OrderCancelledEvent["data"] = {
    id: orderId,
    userId: "123",
    status: OrderStatus.Cancelled,
    expiresAt: new Date().toISOString(),
    version: 0,
    ticket: {
      id: ticket.id,
      price: ticket.price,
    },
  };

  // @ts-ignore
  const msg: Message = {
    ack: jest.fn(),
  };

  return { listener, data, ticket, msg, orderId };
};

it("updates the ticket, clears the orderId, and publishes a TicketUpdated event", async () => {
  const { listener, data, ticket, msg } = await setup();

  await listener.onMessage(data, msg);

  // Fetch the updated ticket
  const updatedTicket = await Ticket.findById(ticket.id);

  expect(updatedTicket).toBeDefined();
  expect(updatedTicket!.orderId).toBeUndefined(); // Ensure orderId is cleared
  expect(updatedTicket!.version).toEqual(ticket.version + 1); // Version should be incremented

  expect(msg.ack).toHaveBeenCalled(); // Ensure the message was acknowledged

  // Verify that the TicketUpdatedPublisher was called with the correct data
  expect(natsWrapper.client.publish).toHaveBeenCalled();
  const publishedData = JSON.parse(
    (natsWrapper.client.publish as jest.Mock).mock.calls[0][1]
  );

  expect(publishedData.id).toEqual(updatedTicket!.id);
  expect(publishedData.orderId).toBeUndefined(); // Ensure orderId is undefined
});

it("throws an error if the ticket does not exist", async () => {
  const { listener, data, msg } = await setup();

  // Change the ticket ID to a non-existent one
  data.ticket.id = new mongoose.Types.ObjectId().toHexString();

  await expect(listener.onMessage(data, msg)).rejects.toThrow(
    "Ticket not found"
  );

  expect(msg.ack).not.toHaveBeenCalled(); // Ensure the message was not acknowledged
});
