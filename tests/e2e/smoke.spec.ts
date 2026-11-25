// E2E Test Suite Outline: Student Purchase & Access Journey
// 1. Visit /courses
// 2. Select course and view syllabus details
// 3. Initiate checkout (redirects to Paystack test authorization)
// 4. Send signed webhook event to /api/webhooks/payments
// 5. Verify entitlement active in /dashboard and access to /learn/[courseId]
