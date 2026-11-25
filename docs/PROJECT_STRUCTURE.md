# Proposed Next.js Project Structure

```text
tav-language-hub/
├── public/
│   ├── images/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   │   ├── page.tsx
│   │   │   ├── about/page.tsx
│   │   │   └── courses/
│   │   │       ├── page.tsx
│   │   │       └── [slug]/page.tsx
│   │   ├── (auth)/
│   │   │   ├── sign-in/page.tsx
│   │   │   └── sign-up/page.tsx
│   │   ├── (student)/
│   │   │   ├── dashboard/page.tsx
│   │   │   └── learn/[courseId]/page.tsx
│   │   ├── (admin)/admin/
│   │   ├── api/webhooks/payments/route.ts
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── marketing/
│   │   ├── courses/
│   │   ├── learning/
│   │   └── admin/
│   ├── features/
│   │   ├── auth/
│   │   ├── courses/
│   │   ├── payments/
│   │   ├── enrolments/
│   │   ├── learning/
│   │   ├── live-sessions/
│   │   └── admin/
│   ├── lib/
│   │   ├── supabase/
│   │   ├── payments/
│   │   ├── video/
│   │   ├── email/
│   │   └── validation/
│   └── types/
├── supabase/migrations/
├── docs/
├── tests/unit/
├── tests/e2e/
├── .env.example
├── .gitignore
├── AGENTS.md
├── README.md
└── package.json
```

## Rules
- Keep route files thin; business logic belongs in feature modules.
- Prefer Server Components; use Client Components for interactions.
- Put authorization and entitlement checks server-side and in RLS.
- Wrap payment/video vendors behind adapters.
- Treat SQL migrations as the source of truth.
- Never commit `.env.local` or secrets.
