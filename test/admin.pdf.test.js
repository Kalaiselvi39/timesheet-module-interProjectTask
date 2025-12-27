import "./setup.js"; // previously require("./setup")
import app from "../src/app.js"; // previously require("../src/app")
import chai from "chai";
import chaiHttp from "chai-http";

const { expect } = chai;
chai.use(chaiHttp);

describe("Admin Filter Timesheet (PDF)", () => {

  it("should download PDF with no filters (all records)", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter/pdf");

    expect(res).to.have.status(200);
    expect(res.headers["content-type"]).to.include("application/pdf");
  });

  it("should download PDF filtered by employee", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter/pdf")
      .query({ emp_id: "EMP00001" });

    expect(res).to.have.status(200);
    expect(res.headers["content-type"]).to.include("application/pdf");
  });

  it("should download PDF filtered by task", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter/pdf")
      .query({ task_id: "TASK001" });

    expect(res).to.have.status(200);
  });

  it("should download PDF filtered by start date", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter/pdf")
      .query({ start_date: "2025-12-01" });

    expect(res).to.have.status(200);
  });

  it("should download PDF filtered by end date", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter/pdf")
      .query({ end_date: "2025-12-31" });

    expect(res).to.have.status(200);
  });

  it("should download PDF filtered by employee + task", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter/pdf")
      .query({
        emp_id: "EMP00001",
        task_id: "TASK001",
      });

    expect(res).to.have.status(200);
  });

  it("should download PDF filtered by employee + date range", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter/pdf")
      .query({
        emp_id: "EMP00001",
        start_date: "2025-12-01",
        end_date: "2025-12-31",
      });

    expect(res).to.have.status(200);
  });

  it("should download PDF filtered by task + date range", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter/pdf")
      .query({
        task_id: "TASK001",
        start_date: "2025-12-01",
        end_date: "2025-12-31",
      });

    expect(res).to.have.status(200);
  });

  it("should download PDF filtered by employee + task + start date", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter/pdf")
      .query({
        emp_id: "EMP00001",
        task_id: "TASK001",
        start_date: "2025-12-01",
      });

    expect(res).to.have.status(200);
  });

  it("should download PDF filtered by employee + task + end date", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter/pdf")
      .query({
        emp_id: "EMP00001",
        task_id: "TASK001",
        end_date: "2025-12-31",
      });

    expect(res).to.have.status(200);
  });

  it("should download PDF filtered by employee + task + full date range", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter/pdf")
      .query({
        emp_id: "EMP00001",
        task_id: "TASK001",
        start_date: "2025-12-01",
        end_date: "2025-12-31",
      });

    expect(res).to.have.status(200);
    expect(res.headers["content-type"]).to.include("application/pdf");
  });

});
