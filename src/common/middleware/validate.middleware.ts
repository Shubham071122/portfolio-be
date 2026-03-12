import { Request, Response, NextFunction } from "express";
import { z } from "zod";

export const validate = (schema: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      if (result.body) req.body = result.body;

      if (result.query) {
        const q = req.query as any;
        Object.keys(q).forEach((key) => delete q[key]);
        Object.assign(q, result.query);
      }

      if (result.params) {
        const p = req.params as any;
        Object.keys(p).forEach((key) => delete p[key]);
        Object.assign(p, result.params);
      }

      return next();
    } catch (error) {
      return next(error);
    }
  };
};
