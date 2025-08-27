import express from "express";
import { json } from "body-parser";
import cookieSession from "cookie-session";

import { NotFoundError, errorHandler, currentUser } from "@coticket/commoncode";

import "express-async-errors";

import { createChargeRouter } from "./routes/new";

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
app.use(createChargeRouter);

app.all("*", async (req, res) => {
  throw new NotFoundError();
});

app.use(errorHandler as express.ErrorRequestHandler);

export { app };
