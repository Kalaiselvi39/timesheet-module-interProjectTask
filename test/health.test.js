import "./setup.js"; // previously require("./setup")
import app from "../src/app.js"; // previously require("../src/app")
import chai from "chai";
import chaiHttp from "chai-http";

const { expect } = chai;
chai.use(chaiHttp);

describe("Health Check", () => {
  it("should return API health status", async () => {
    const res = await chai.request(app).get("/health");
    expect(res).to.have.status(200);
    expect(res.body).to.have.property("status", "OK");
  });
});
