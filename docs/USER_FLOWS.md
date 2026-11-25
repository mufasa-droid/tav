# User Flows

## Visitor discovers a course
1. Opens a concise homepage.
2. Goes to the course catalogue.
3. Opens a course detail page.
4. Reviews level, learning outcomes, format, schedule (if applicable), price and enrolment action.

## Purchase
1. Student selects Enrol.
2. Signs in or creates an account.
3. Reviews course and price.
4. Starts hosted checkout.
5. Payment provider processes payment.
6. Server verifies provider webhook.
7. Server creates enrolment.
8. Course appears in My Learning.

## Self-paced learning
1. Student opens My Learning.
2. Selects an enrolled course.
3. Opens modules and lessons.
4. Watches recorded lessons or reads/listens to lesson content.
5. Downloads permitted resources through an authorized, short-lived link.
6. Progress is saved.

## Live learning
1. Student is enrolled in the relevant course or cohort.
2. Student sees upcoming sessions in the appropriate timezone.
3. Private meeting link is shown only to eligible students.
4. Student joins through the external meeting provider.
5. Instructor/admin can record attendance.

## Admin publishes a course
1. Admin creates a draft.
2. Adds title, description, level, price and thumbnail.
3. Adds modules, lessons, video assets and resources.
4. Adds live sessions if applicable.
5. Previews and publishes the course.

## Exceptions
- Failed payment: no enrolment.
- Pending payment: no access until verified.
- Duplicate webhook: no duplicate payment/enrolment.
- Refund: update payment record and apply TAV's published access/refund policy.
- Admin-granted access: record who granted it and when.
