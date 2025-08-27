import requst from "supertest";
import { app } from "../../app";

const createTicket = (title: string, price: number) => {
  return requst(app).post("/api/tickets").set("Cookie", global.signin()).send({
    title,
    price,
  });
};

it("can fetch a list of tickets", async () => {
  // Create three tickets

  await createTicket("concert", 20);
  await createTicket("concert2", 30);
  await createTicket("concert3", 40);

  // Make a request to get the tickets
  const response = await requst(app).get("/api/tickets");
  // Expect the response to be 200
  expect(response.status).toBe(200);
  // Expect the response to have the correct number of tickets
  expect(response.body.length).toBe(3);
}); // end of it
