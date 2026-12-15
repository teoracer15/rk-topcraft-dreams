import { createFileRoute } from "@tanstack/react-router";

// Called by the database after a new enquiry is saved. The caller sends only an id.
// The handler acts only on an alert record the database itself created, and only once,
// so calling it with anything else does nothing. It never reads or returns enquiry details.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const Route = createFileRoute("/api/public/lead-alert")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let leadId: unknown;
        try {
          leadId = ((await request.json()) as { lead_id?: unknown }).lead_id;
        } catch {
          return new Response(null, { status: 400 });
        }
        if (typeof leadId !== "string" || !UUID.test(leadId)) {
          return new Response(null, { status: 400 });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        // Claim the alert: succeeds for one caller only, and only for a real, unsent alert.
        const { data: claimed, error } = await supabaseAdmin
          .from("lead_alerts")
          .update({ sent_at: new Date().toISOString() })
          .eq("lead_id", leadId)
          .is("sent_at", null)
          .select("created_at")
          .maybeSingle();
        if (error) {
          console.error("lead alert: could not claim alert record");
          return new Response(null, { status: 500 });
        }
        if (!claimed) return new Response(null, { status: 204 });

        const receivedAt =
          new Intl.DateTimeFormat("en-GB", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "Europe/Madrid",
          }).format(new Date(claimed.created_at)) + " (Spain time)";

        try {
          const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
          const result = await sendTemplateEmail("lead-alert", "", {
            templateData: { receivedAt },
            idempotencyKey: `lead-alert-${leadId}`,
          });
          // A suppressed recipient returns normally. Do not mark the alert as sent.
          if (!result.sent && result.reason === "recipient_suppressed") {
            throw new Error("Alert recipient suppressed");
          }
        } catch (e) {
          // Release the claim so the unsent alert stays visible; log no enquiry details.
          await supabaseAdmin.from("lead_alerts").update({ sent_at: null }).eq("lead_id", leadId);
          const code = e instanceof Error && "code" in e ? String(e.code) : "unknown";
          console.error(`lead alert: send failed (${code})`);
          return new Response(null, { status: 502 });
        }
        return new Response(null, { status: 204 });
      },
    },
  },
});
