import { StatusCodes } from 'http-status-codes';

import { customErrorResponse } from '../utils/common/responseObjects.js';

export const validate = (schema) => {
  return async (req, res, next) => {
    try {
      await schema.parseAsync(req.body);
      next();
    } catch (error) {
      // Log Zod validation error to backend console (safe access)
      console.error('🛑 Zod validation error:', error?.errors ?? error);

      const explanation = [];
      let errorMessage = '';

      // Zod v3 uses `errors` array; some variants use `issues`. Guard both.
      const issues = Array.isArray(error?.errors)
        ? error.errors
        : Array.isArray(error?.issues)
        ? error.issues
        : null;

      if (Array.isArray(issues)) {
        issues.forEach((key) => {
          const pathPart = Array.isArray(key.path) && key.path.length ? key.path[0] : 'field';
          const msg = key.message || String(key);
          explanation.push(`${pathPart} ${msg}`);
          errorMessage += ` : ${pathPart} ${msg}`;
        });
      } else {
        // Fallback for non-Zod errors or unexpected shapes
        const msg = error?.message || 'Validation failed';
        explanation.push(msg);
        errorMessage = ` : ${msg}`;
      }

      res.status(StatusCodes.BAD_REQUEST).json(
        customErrorResponse({
          message: 'Validation error' + errorMessage,
          explanation: explanation
        })
      );
    }
  };
};
