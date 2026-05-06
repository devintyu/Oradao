import { createClient } from '@supabase/supabase-js';
import { estimateCost } from './model-router';

function getAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}

export interface UsageRecord {
  userId?: string | null;
  taskType: string;
  modelUsed: string;
  inputTokens: number;
  outputTokens: number;
  cachedTokens?: number;
  feature?: string;
}

export async function trackUsage(rec: UsageRecord): Promise<void> {
  try {
    const cost = estimateCost(rec.taskType, rec.inputTokens, rec.outputTokens);
    await getAdmin().from('ai_usage').insert({
      user_id:         rec.userId ?? null,
      task_type:       rec.taskType,
      model_used:      rec.modelUsed,
      input_tokens:    rec.inputTokens,
      output_tokens:   rec.outputTokens,
      cached_tokens:   rec.cachedTokens ?? 0,
      estimated_cost:  cost,
      feature:         rec.feature ?? null,
    });
  } catch {
    // never let tracking break the main request
  }
}
