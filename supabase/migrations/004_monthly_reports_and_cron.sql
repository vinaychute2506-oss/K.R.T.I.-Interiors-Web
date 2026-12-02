-- ==========================================================================
-- K.R.T.I. Interiors — Phase 7C: Monthly Reports Tracking & Deduplication
-- ==========================================================================

CREATE TABLE IF NOT EXISTS public.monthly_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_month text NOT NULL UNIQUE CHECK (report_month ~ '^\d{4}-\d{2}$'),
  total_enquiries integer NOT NULL DEFAULT 0,
  converted integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'sent' CHECK (status IN ('sent', 'failed', 'skipped')),
  error_message text,
  sent_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.monthly_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can read monthly reports" ON public.monthly_reports;
CREATE POLICY "Admins can read monthly reports"
  ON public.monthly_reports
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

GRANT SELECT ON public.monthly_reports TO authenticated;
GRANT ALL ON public.leads TO service_role;
GRANT ALL ON public.monthly_reports TO service_role;
