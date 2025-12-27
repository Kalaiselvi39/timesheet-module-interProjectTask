import "./setup.js"; // previously require("./setup");
import app from "../src/app.js"; // previously require("../src/app")
import chai from "chai";
import chaiHttp from "chai-http";

const { expect } = chai;
chai.use(chaiHttp);

describe("Admin Monthly Timesheet API", () => {

  it("should return monthly timesheet data", async () => {
    const res = await chai
      .request(app)
      .get("/api/reports/monthly/EMP00001/2025/12");

    expect(res).to.have.status(200);
  });

  it("should fail when required params missing", async () => {
    const res = await chai
      .request(app)
      .get("/api/reports/monthly/EMP00001/2025"); 

    expect(res).to.have.status(404);
  });

});
