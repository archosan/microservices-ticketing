import nats from "node-nats-streaming";
import { TicketCreatedListener } from "./events/ticket-created-listener";
const stan = nats.connect("ticketing", "123", {
  url: "http://localhost:4222",
});

stan.on("connect", () => {
  console.log("listener connected to NATS");

  stan.on("close", () => {
    console.log("NATS connection closed");
    process.exit();
  });

  const ticketCreatedListener = new TicketCreatedListener(stan);
  ticketCreatedListener.listen();
});
