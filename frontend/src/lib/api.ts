const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

export async function submitInquiry(payload: {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
}) {
  const response = await fetch(`${API_BASE}/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as { message?: string };
  if (!response.ok) {
    throw new Error(data.message || 'Unable to send your message. Please try again.');
  }
  return data;
}
