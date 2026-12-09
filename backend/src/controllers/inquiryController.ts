import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { Inquiry } from '../models/Inquiry.js';

const inquiryInput = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(120).optional().default(''),
  subject: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10).max(5000),
});

export async function createInquiry(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = inquiryInput.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        message: 'Please check the submitted information.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    await Inquiry.create(parsed.data);
    res.status(201).json({ message: 'Your inquiry has been received.' });
  } catch (error) {
    next(error);
  }
}
