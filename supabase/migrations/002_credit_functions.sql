-- Edge function helper: deduct credit, call AI, refund on failure (setup.md §12)
-- Deploy with: supabase functions deploy process-ai-scan

CREATE OR REPLACE FUNCTION public.deduct_credit_for_scan(p_user_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_balance INT;
BEGIN
  SELECT balance INTO v_balance FROM public.credits WHERE user_id = p_user_id FOR UPDATE;
  IF v_balance IS NULL OR v_balance < 1 THEN
    RETURN FALSE;
  END IF;
  UPDATE public.credits SET balance = balance - 1, updated_at = now() WHERE user_id = p_user_id;
  INSERT INTO public.credit_transactions (user_id, amount, type, reason)
  VALUES (p_user_id, -1, 'spend', 'ai_scan');
  RETURN TRUE;
END;
$$;

CREATE OR REPLACE FUNCTION public.refund_credit_for_scan(p_user_id UUID, p_scan_id UUID DEFAULT NULL)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.credits SET balance = balance + 1, updated_at = now() WHERE user_id = p_user_id;
  INSERT INTO public.credit_transactions (user_id, amount, type, reason, ai_scan_id)
  VALUES (p_user_id, 1, 'refund', 'ai_scan_failed', p_scan_id);
END;
$$;
