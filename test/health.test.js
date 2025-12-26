require("./setup");
const app = require("../src/app");
const chai = require("chai");

describe("Health Check", () => {
  it("should return API health status", async () => {
    const res = await chai.request(app).get("/health");
    expect(res).to.have.status(200);
    expect(res.body).to.have.property("status", "OK");
  });
});
