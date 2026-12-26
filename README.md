# Restoring Hope Clinic

The website for [Restoring Hope Clinic](https://www.restoringhopeclinic.org), a student-led, physician-supervised nonprofit offering free medical, dental and mental health care at 7Hills Homeless Center in Fayetteville, Arkansas.

The home page opens on a painted Hawksbill Crag that closes into the outline of Arkansas as you scroll.

## Built with

Next.js 14 (App Router), React 18, TypeScript and Tailwind CSS. Donations run through Givebutter.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

The pages work without any setup. To send form submissions by email, add one of these to `.env.local` (see `lib/email.ts`):

- `RESEND_API_KEY`, and optionally `RESEND_FROM_EMAIL`
- `GMAIL_USER` and `GMAIL_APP_PASSWORD`
- `WEB3FORMS_ACCESS_KEY`

## Contact

restoringhopeclinic@gmail.com
