-- ==========================================================================
-- K.R.T.I. Interiors — Phase 6A: Email Notification Delivery Tracking
-- ==========================================================================

ALTER TABLE public.leads
  ADD COLUMN IF NOT EXISTS notification_status text NOT NULL DEFAULT 'pending'
    CHECK (notification_status IN ('pending', 'sent', 'failed', 'skipped')),
  ADD COLUMN IF NOT EXISTS notification_error text,
  ADD COLUMN IF NOT EXISTS notified_at timestamptz;

CREATE INDEX IF NOT EXISTS idx_leads_notification_status
  ON public.leads (notification_status);
