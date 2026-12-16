<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- New-enquiry alerts: a database trigger on `public.leads` records the id in `public.lead_alerts` and calls `/api/public/lead-alert`, which claims that record once and sends the `lead-alert` template. Why: the form inserts from the browser, and frontend files must stay untouched.
- Alert emails and server logs never contain enquiry details (name, email, message). Why: owner's privacy requirement.
- Alerting must never block or fail a `leads` insert. Why: saving the enquiry matters more than the email.
- Discovery responses use the public canonical origin, never the requesting preview host; keep the existing localized public paths. Why: crawlers must attribute sitemap entries to the published website.
