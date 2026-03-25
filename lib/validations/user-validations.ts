import * as Joi from 'joi';

export const AuthLoginValidation = Joi.object({
  username: Joi.string().min(5).required(),
  password: Joi.string().min(5).required(),
}).required();
