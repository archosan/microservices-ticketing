import express from "express";
import { json } from "body-parser";
import cookieSession from "cookie-session";

import { NotFoundError, errorHandler, currentUser } from "@coticket/commoncode";

import "express-async-errors";
import { showTicketRouter } from "./routes/show";
import { createTicketRouter } from "./routes/new";
import { indexTicketRouter } from "./routes/index";
import { updateTicketRouter } from "./routes/update";
const app = express();
app.set("trust proxy", true); // trust first proxy
app.use(json());
app.use(
  cookieSession({
    signed: false,
    secure: process.env.NODE_ENV !== "test",
  })
);

app.use(currentUser);
// Routes
app.use(showTicketRouter);
app.use(createTicketRouter);
app.use(indexTicketRouter);
app.use(updateTicketRouter);
app.all("*", async (req, res) => {
  throw new NotFoundError();
});

app.use(errorHandler as express.ErrorRequestHandler);

export { app };
