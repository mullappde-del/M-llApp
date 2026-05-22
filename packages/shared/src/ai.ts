import type { AiScanResult } from './types';

/** Structured AI response (setup.md §4) */
export interface AiModelResponse {
  detected_item: string;
  bin: string;
  category_slug: string;
  confidence: number;
  explanation: string;
  needs_user_check: boolean;
}

export function formatUserMessage(result: AiModelResponse): string {
  const pct = Math.round(result.confidence * 100);
  const likely = result.needs_user_check ? 'wahrscheinlich' : '';
  const prefix = likely ? `Das ist ${likely} ` : 'Das ist ';
  return `${prefix}${result.detected_item}. ${result.bin}. (${pct}% sicher) ${result.explanation}`;
}

export function toAiScanResult(raw: AiModelResponse): AiScanResult {
  return {
    detected_item: raw.detected_item,
    bin: raw.bin,
    category_slug: raw.category_slug as AiScanResult['category_slug'],
    confidence: raw.confidence,
    explanation: raw.explanation,
    needs_user_check: raw.needs_user_check,
    user_message: formatUserMessage(raw),
  };
}
