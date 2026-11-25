# System Architecture

## Product
TAV is a Yorùbá language-learning platform selling courses through a hybrid model:
- Self-paced recorded lessons, audio/text lessons and resources.
- Scheduled instructor-led live classes.

The first release is a responsive web app. The translation model and native mobile apps are out of scope.

## Architecture decision
Use a **modular monolith**: one Next.js application with distinct feature modules, backed by Supabase. Do not start with microservices.

## High-level diagram

```mermaid
flowchart TD
 V[Visitor] --> WEB[Next.js application]
 S[Student] --> WEB
 A[Admin / Instructor] --> WEB
 WEB --> AUTH[Supabase Auth]
 WEB --> APP[Server-side feature modules]
 APP --> DB[(Supabase PostgreSQL)]
 APP --> ST[Supabase Storage]
 APP --> PAY[Payment provider]
 APP --> VID[Video hosting provider]
 APP --> MAIL[Email provider]
 PAY -->|Signed webhook| WH[Payment webhook endpoint]
 WH --> APP
```

## Modules
| Module | Responsibility |
|---|---|
| Public website | Home, about, course catalogue, course details |
| Identity | Sign-up, sign-in, password reset, profile |
| Catalogue | Course descriptions, levels, pricing, publishing |
| Checkout | Create payment attempts and hosted checkout |
| Payments | Verify webhooks, record transactions, handle retries |
| Enrolments | Grant/revoke course entitlements |
| Learning | Course outline, lessons, progress, protected resources |
| Live classes | Schedule, instructor, private meeting details, attendance |
| Administration | Manage content, students, payments and enrolments |
| Notifications | Purchase confirmations and live-class reminders |

## Purchase and access flow
1. Student signs in and chooses a published course.
2. Server creates a pending payment with a unique reference.
3. Student pays through the provider's hosted checkout.
4. Provider sends a signed webhook.
5. Server verifies the signature and, where supported, confirms the transaction with the provider API.
6. Server processes the event idempotently.
7. Only then does it mark payment successful and create the enrolment.
8. Student sees the course in My Learning.

**A browser redirect or client-side success message must never grant paid access.**

## Content delivery
- Course/lesson metadata lives in PostgreSQL.
- Use private Supabase Storage buckets for documents and downloadable resources; issue short-lived signed URLs after checking enrolment.
- Use a dedicated video streaming provider for recorded lessons. Ordinary object storage alone is not a complete video-streaming solution.
- Store video provider asset IDs, not provider secrets, in the database.
- Live meeting links are private and available only to enrolled learners and authorized staff.

## Live class MVP
Do not build video conferencing. Integrate an existing service such as Zoom or Google Meet. Store course/cohort, title, instructor, start/end time, timezone, private meeting URL and session status. Show the link only after server-side entitlement checks.

## Security
- Keep Supabase service-role, payment and video secrets server-side only.
- Enforce Supabase Row Level Security (RLS).
- Validate server inputs (e.g. Zod).
- Check course entitlement on every protected lesson/resource request.
- Verify payment webhook signatures and make processing idempotent.
- Enforce admin/instructor permissions on the server and database, not only in the UI.
- Do not log passwords, tokens, payment secrets or unnecessary private learning content.
- Use least-privilege storage policies and short-lived signed URLs.
- Keep secrets out of Git.

## Deployment
- Web app: Vercel
- Database/auth/storage: Supabase
- Payments: selected provider
- Video: selected streaming provider
- Email: selected transactional email provider

Use separate development and production environments, database migrations, backups, monitoring and payment reconciliation.

## Decisions to confirm
Payment provider/currencies; video provider and download policy; live-class provider; one-time vs subscription/instalment pricing; course access expiry; whether live classes are cohort-based; instructor roles.
