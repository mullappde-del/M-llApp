import type { AiScanResult } from '@muell/shared';

const AI_API_URL = process.env.EXPO_PUBLIC_AI_API_URL ?? 'http://localhost:8000';

export async function scanWasteImage(
  uri: string,
  options?: { mock?: boolean; city?: string }
): Promise<AiScanResult> {
  const form = new FormData();
  form.append('file', {
    uri,
    name: 'waste.jpg',
    type: 'image/jpeg',
  } as unknown as Blob);

  const params = new URLSearchParams();
  if (options?.mock) params.set('mock', '1');
  if (options?.city) params.set('city', options.city);

  const res = await fetch(`${AI_API_URL}/v1/scan?${params}`, {
    method: 'POST',
    body: form,
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || 'AI scan failed');
  }

  const data = await res.json();
  const r = data.result;
  return {
    detected_item: r.detected_item,
    bin: r.bin,
    category_slug: r.category_slug,
    confidence: r.confidence,
    explanation: r.explanation,
    needs_user_check: r.needs_user_check,
    user_message: data.user_message,
  };
}
