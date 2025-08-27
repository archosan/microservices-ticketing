import nats from "node-nats-streaming";
import { TicketCreatedPublisher } from "./ticket-created-publisher";

const stan = nats.connect("ticketing", "abc", {
  url: "http://localhost:4222",
});

stan.on("connect", () => {
  console.log("publisher connected to NATS");

  const publisher = new TicketCreatedPublisher(stan);

  publisher
    .publish({
      id: "123",
      title: "Concert",
      price: 20,
    })
    .then(() => {
      console.log("Event published successfully");
    })
    .catch((err) => {
      console.error("Error publishing event:", err);
    });
});
