# SAT Mastery

Professional SAT prep platform built with Next.js 14, Tailwind CSS, Lucide React, and Supabase.

## Included

- Auth-first entrance page
- Email OTP verification flow
- Google and Apple OAuth buttons
- Personalized dashboard with `Hello, [Name]`
- Editable latest SAT score saved to profile
- Daily streak tracking
- Vocabulary practice page with four study modes
- Question bank and dedicated math workspace
- Official Desmos calculator in a draggable, resizable window
- Real-time answer validation
- Pro tutoring CTA linked to Telegram

## Local run

1. Install Node.js 18+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase project URL and anon key.
5. Run the SQL in [`/Users/azer/Desktop/c/supabase/schema.sql`](/Users/azer/Desktop/c/supabase/schema.sql).
6. In Supabase Auth, enable:
   - Email OTP
   - Google provider
   - Apple provider
7. Set your auth redirect URLs to:
   - `http://127.0.0.1:4180/auth/callback`
   - your future production domain callback
8. Run `npm run dev`.

## Notes

- Without Supabase env keys, the app still renders for local UI preview.
- Real OTP, Google login, Apple login, and profile persistence require a live Supabase project.
