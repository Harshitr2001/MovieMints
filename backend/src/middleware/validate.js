import { matchedData, validationResult } from 'express-validator';
import { ApiError } from '../utils/ApiError.js';

/** Runs the checks and puts the cleaned, known fields of the request in req.valid. */
export const validate = (...checks) => [
  ...checks,
  (req, res, next) => {
    const [problem] = validationResult(req).array();
    if (problem) throw new ApiError(400, problem.msg);
    req.valid = matchedData(req);
    next();
  },
];

/** Forms with a file send lists as JSON text, so they are parsed before validation. */
export const parseJsonFields =
  (...names) =>
  (req, res, next) => {
    for (const name of names) {
      if (req.body?.[name] === undefined) continue;
      try {
        req.body[name] = JSON.parse(req.body[name]);
      } catch {
        throw new ApiError(400, `${name} is not valid`);
      }
    }
    next();
  };
