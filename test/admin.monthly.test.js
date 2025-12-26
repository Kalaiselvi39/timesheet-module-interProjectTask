require("./setup");
const app = require("../src/app");
const chai = require("chai");
const expect = chai.expect;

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
