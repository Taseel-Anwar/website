# Website

## Booking email setup

Appointment requests are sent server-side through Resend to `taseel.work@gmail.com`.
Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in the Vercel project environment
variables. The `RESEND_FROM_EMAIL` address must be a verified sender in Resend.
For local development, set the same values in an untracked `.env.local` file and
restart the Vite server. Never add the Resend API key to browser-exposed `VITE_`
variables or commit it.

The calendar accepts weekday requests up to 28 days ahead, with times shown in
Pakistan Standard Time. A request email is not a calendar reservation; the
appointment is confirmed when Taseel replies.
