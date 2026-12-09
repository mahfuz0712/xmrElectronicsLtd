import { createNexusClient, isNexusError } from 'nexus-frontend';

const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

const api = createNexusClient({
  baseURL: API_BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

export interface InquiryPayload {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
}

export async function submitInquiry(payload: InquiryPayload) {
  try {
    const response = await api.post<{ id: string }, { data: InquiryPayload }>(
      '/inquiries',
      payload,
    );
    return response.data.data;
  } catch (error) {
    if (isNexusError(error)) {
      throw new Error(error.message);
    }
    throw new Error('Unable to send your message. Please try again.');
  }
}
