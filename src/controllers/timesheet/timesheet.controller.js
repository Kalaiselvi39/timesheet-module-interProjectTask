import * as timesheetService from "./timesheet.service.js";

const safeJson = (data) =>
  JSON.parse(
    JSON.stringify(data, (_, v) =>
      typeof v === "bigint" ? v.toString() : v
    )
  );

export const punchIn = async (req, res, next) => {
  try {
    const emp_id = req.params.emp_id || req.body.emp_id;

    if (!emp_id) {
      return res.status(400).json({
        success: false,
        message: "emp_id is required",
      });
    }

    const result = await timesheetService.punchIn(emp_id);

    res.status(201).json({
      success: true,
      message: "Punch-in successful",
      data: safeJson(result),
    });
  } catch (error) {
    console.error(error.message);

    return res.status(400).json({
      error: error.message
    });
  }
};

export const punchOut = async (req, res, next) => {
  try {
    const emp_id = req.params.emp_id || req.body.emp_id;
    const description = req.body.description;

    if (!emp_id ) {
      return res.status(400).json({
        success: false,
        message: "emp_id and description is required",
      });
    }
    if(!description){
      return res.status(500).json({
        message: "description is not given"});
    }

    const result = await timesheetService.punchOut({emp_id,description});

    res.status(200).json({
      success: true,
      message: "Punch-out successful",
      data: safeJson(result),
    });
  } catch (err) {
    next(err);
  }
};

export const getTimesheetByDate = async (req, res, next) => {
  try {
    const { emp_id } = req.query;
    const { date } = req.params;

    if (!emp_id) {
      return res.status(400).json({
        success: false,
        message: "emp_id is required",
      });
    }

    const result = await timesheetService.getByDate(emp_id, date);

    res.status(200).json({
      success: true,
      data: safeJson(result),
    });
  } catch (err) {
    next(err);
  }
};

export const getAllTimesheets = async (req, res, next) => {
  try {
    const result = await timesheetService.getAll();

    res.status(200).json({
      success: true,
      data: safeJson(result),
    });
  } catch (err) {
    next(err);
  }
};

export const autoPunchOut = async (req, res, next) => {
  try {
    const result = await timesheetService.autoPunchOut();

    res.status(200).json({
      success: true,
      message: "Auto punch-out executed",
      data: safeJson(result),
    });
  } catch (err) {
    next(err);
  }
};