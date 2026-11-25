# MVP Scope

## Include
### Public
- Home, About, course catalogue and course detail pages
- Sign-up, sign-in and password reset
- Contact/help information
- Responsive mobile and desktop experience

### Sales
- One-course checkout
- Hosted payment page
- Server-side payment verification
- Purchase confirmation and payment history
- Enrolment creation

### Student
- Dashboard and My Courses
- Modules and lessons
- Recorded lesson playback
- Downloadable resources when permitted
- Basic lesson progress
- Upcoming live sessions and protected meeting links

### Admin
- Admin-only access
- Create, edit, publish and archive courses
- Manage modules, lessons and resources
- Manage live sessions
- View students, payments and enrolments
- Grant/revoke access with an audit trail

## Defer
- Native mobile apps
- TAV-owned Yorùbá translation model or AI tutor
- Community/forum/direct messaging
- Certificates and complex quizzes
- Subscriptions, instalments and multi-currency until required
- Affiliate system and advanced analytics

## Acceptance criteria
1. Published courses are browsable on mobile and desktop.
2. Students can register and sign in.
3. Payment is verified server-side before access is granted.
4. Failed, pending and duplicate webhooks do not grant duplicate access.
5. Students cannot read another student's private data.
6. Non-enrolled users cannot access paid lessons, resources or meeting links.
7. Admin can manage course content without editing database rows manually.
8. Students can access recorded lessons and permitted downloads.
9. Students can see relevant live-session details.
10. Core flows pass automated and manual tests.

## Product decisions still needed
- One-time purchase with lifetime access, or expiry?
- Are live classes attached to courses or specific cohorts/intakes?
- Are recordings stream-only, downloadable or mixed?
- One course per checkout or multiple courses?
- Launch currencies and payment methods?
- One admin or multiple instructors?
