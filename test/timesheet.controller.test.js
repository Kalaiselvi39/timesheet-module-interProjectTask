import "./setup.js";
import app from "../src/app.js";
import chai from "chai";
import chaiHttp from "chai-http";

const { expect } = chai;
chai.use(chaiHttp);

describe("Timesheet Controller API", () => {

  let empId = "EMP_TEST_001";

  /* -------------------- PUNCH IN -------------------- */
  describe("POST /api/timesheet/punch-in/:emp_id", () => {

    it("should fail punch-in when external holiday API fails", async () => {
      const res = await chai
        .request(app)
        .post(`/api/timesheet/punch-in/${empId}`);

      expect(res).to.have.status(400);
    });

    it("should return 404 when emp_id is missing in route", async () => {
      const res = await chai
        .request(app)
        .post("/api/timesheet/punch-in");

      expect(res).to.have.status(404);
    });
  });

  /* -------------------- PUNCH OUT -------------------- */
  describe("POST /api/timesheet/punch-out/:emp_id", () => {

    it("should fail punch-out if no active punch-in exists", async () => {
      const res = await chai
        .request(app)
        .post(`/api/timesheet/punch-out/${empId}`)
        .send({ description: "Work done" });

      expect(res).to.have.status(500);
    });

    it("should fail when description is missing", async () => {
      const res = await chai
        .request(app)
        .post(`/api/timesheet/punch-out/${empId}`);

      expect(res).to.have.status(500);
    });

    it("should return 404 when emp_id is missing in route", async () => {
      const res = await chai
        .request(app)
        .post("/api/timesheet/punch-out")
        .send({ description: "Work done" });

      expect(res).to.have.status(404);
    });
  });

  /* -------------------- GET BY DATE -------------------- */
  describe("GET /api/timesheet/date/:date", () => {

    it("should return 404 when no timesheet exists for date", async () => {
      const res = await chai
        .request(app)
        .get("/api/timesheet/date/2025-12-01")
        .query({ emp_id: empId });

      expect(res).to.have.status(404);
    });

    it("should return 404 when emp_id is missing", async () => {
      const res = await chai
        .request(app)
        .get("/api/timesheet/date/2025-12-01");

      expect(res).to.have.status(404);
    });
  });

  /* -------------------- GET ALL -------------------- */
  describe("GET /api/timesheet", () => {
    it("should return all timesheets", async () => {
      const res = await chai.request(app).get("/api/timesheet");

      expect(res).to.have.status(200);
      expect(res.body.data).to.be.an("array");
    });
  });

  /* -------------------- AUTO PUNCH OUT -------------------- */
  describe("POST /api/timesheet/auto-punch-out", () => {
    it("should execute auto punch-out", async () => {
      const res = await chai
        .request(app)
        .post("/api/timesheet/auto-punch-out");

      expect(res).to.have.status(200);
    });
  });
});
