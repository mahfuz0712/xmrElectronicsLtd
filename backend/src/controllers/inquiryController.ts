import type { Request, Response } from 'express';
import { NexusError, successResponse } from 'nexus-backend';
import { z } from 'zod';
import { Inquiry } from '../models/Inquiry.js';

const inquiryInput = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(120).optional().default(''),
  subject: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10).max(5000),
});

export async function createInquiry(req: Request, res: Response): Promise<void> {
  const parsed = inquiryInput.safeParse(req.body);
  if (!parsed.success) {
    throw new NexusError(
      'Please check the submitted information.',
      400,
      parsed.error.flatten().fieldErrors,
    );
  }

  const inquiry = await Inquiry.create(parsed.data);
  res.status(201).json(
    successResponse({ id: inquiry.id }, 'Your inquiry has been received.'),
  );
}
