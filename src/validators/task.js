import Joi from "joi";

export const createTaskSchema = Joi.object({
  title: Joi.string().trim().required().max(100),
  description: Joi.string().trim().allow("").max(500),
  status: Joi.string().valid("todo", "in-progress", "done").optional(),
  tags: Joi.array().items(Joi.string().trim()).max(10).optional(),
});
