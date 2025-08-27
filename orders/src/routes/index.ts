import express, { Request, Response } from "express";
import { requireAuth } from "@coticket/commoncode";
import { Order } from "../models/order";
// import { OrderStatus } from "@coticket/commoncode"; // Uncomment if needed
const router = express.Router();

router.get("/api/orders", requireAuth, async (req: Request, res: Response) => {
  const orders = await Order.find({
    userId: req.currentUser!.id,
  }).populate("ticket");

  res.send(orders);
});

export { router as indexRouter };
