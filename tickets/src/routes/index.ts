import express, { Request, Response } from "express";
import { Ticket } from "../models/ticket";

const router = express.Router();

router.get("/api/tickets", async (req: Request, res: Response) => {
  const tickets = await Ticket.find({
    orderId: undefined, // Only fetch tickets that are not part of an order
  });
  res.status(200).send(tickets);
});

export { router as indexTicketRouter };
