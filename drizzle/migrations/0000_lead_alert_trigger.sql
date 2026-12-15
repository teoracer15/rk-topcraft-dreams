CREATE EXTENSION IF NOT EXISTS pg_net;

CREATE TABLE public.lead_alerts (
  lead_id uuid PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  sent_at timestamptz
);

GRANT ALL ON public.lead_alerts TO service_role;

ALTER TABLE public.lead_alerts ENABLE ROW LEVEL SECURITY;
-- No policies: only the server (service role) can read or write alert records.

CREATE OR REPLACE FUNCTION public.notify_new_lead()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  BEGIN
    INSERT INTO public.lead_alerts (lead_id, created_at)
    VALUES (NEW.id, NEW.created_at)
    ON CONFLICT (lead_id) DO NOTHING;

    PERFORM net.http_post(
      url := 'https://project--bb603b99-98dc-48cd-970b-b5505c2c7b4a.lovable.app/api/public/lead-alert',
      body := jsonb_build_object('lead_id', NEW.id),
      headers := '{"Content-Type": "application/json"}'::jsonb,
      timeout_milliseconds := 10000
    );
  EXCEPTION WHEN OTHERS THEN
    -- Alerting must never block saving an enquiry.
    NULL;
  END;
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.notify_new_lead() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER leads_notify_new_lead
AFTER INSERT ON public.leads
FOR EACH ROW
EXECUTE FUNCTION public.notify_new_lead();