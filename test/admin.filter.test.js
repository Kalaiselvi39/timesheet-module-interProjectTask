import "./setup.js"; // previously require("./setup");
import app from "../src/app.js"; // previously require("../src/app")
import chai from "chai";
import chaiHttp from "chai-http";

const { expect } = chai;
chai.use(chaiHttp);

describe("Admin Filter Timesheet (JSON)", () => {

  it("should return all records when no filters are provided", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter");

    expect(res).to.have.status(200);
    expect(res.body.data).to.be.an("array");
  });

  it("should filter by employee only", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter")
      .query({ emp_id: "EMP00001" });

    expect(res).to.have.status(200);
    expect(res.body.data).to.be.an("array");
  });

  it("should filter by task only", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter")
      .query({ task_id: "TASK001" });

    expect(res).to.have.status(200);
    expect(res.body.data).to.be.an("array");
  });

  it("should filter by start_date only", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter")
      .query({ start_date: "2025-12-01" });

    expect(res).to.have.status(200);
  });

  it("should filter by end_date only", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter")
      .query({ end_date: "2025-12-31" });

    expect(res).to.have.status(200);
  });

  it("should filter by employee + task", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter")
      .query({
        emp_id: "EMP00001",
        task_id: "TASK001",
      });

    expect(res).to.have.status(200);
  });

  it("should filter by employee + date range", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter")
      .query({
        emp_id: "EMP00001",
        start_date: "2025-12-01",
        end_date: "2025-12-31",
      });

    expect(res).to.have.status(200);
  });

  it("should filter by task + date range", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter")
      .query({
        task_id: "TASK001",
        start_date: "2025-12-01",
        end_date: "2025-12-31",
      });

    expect(res).to.have.status(200);
  });

  it("should filter by employee + task + start_date", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter")
      .query({
        emp_id: "EMP00001",
        task_id: "TASK001",
        start_date: "2025-12-01",
      });

    expect(res).to.have.status(200);
  });

  it("should filter by employee + task + end_date", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter")
      .query({
        emp_id: "EMP00001",
        task_id: "TASK001",
        end_date: "2025-12-31",
      });

    expect(res).to.have.status(200);
  });

  it("should filter by employee + task + full date range", async () => {
    const res = await chai
      .request(app)
      .get("/api/admin/timesheets/filter")
      .query({
        emp_id: "EMP00001",
        task_id: "TASK001",
        start_date: "2025-12-01",
        end_date: "2025-12-31",
      });

    expect(res).to.have.status(200);
    expect(res.body).to.have.property("data").that.is.an("array");
  });

});
