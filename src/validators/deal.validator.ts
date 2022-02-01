import Joi from 'joi';

export const createDealSchema = Joi.object({
  title: Joi.string().required().min(3).max(100),
  value: Joi.number().required().min(0),
  customerName: Joi.string().required(),
  status: Joi.string().valid('OPEN', 'WON', 'LOST').default('OPEN'),
});

export const updateDealStatusSchema = Joi.object({
  status: Joi.string().valid('OPEN', 'WON', 'LOST').required(),
});
