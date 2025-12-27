const Joi = require('joi');

exports.dateParamSchema = Joi.object({
  date: Joi.date().iso().required()
});

exports.updateTimesheetSchema = Joi.object({
  punch_in: Joi.date().optional(),
  punch_out: Joi.date().greater(Joi.ref('punch_in')).optional(),
  reason: Joi.string().min(3).optional()
});