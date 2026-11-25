# Proposed Database Schema

Planning design only; no migrations have been run. Use UUID primary keys, `timestamptz`, foreign keys, indexes and explicit constraints.

## Relationships

```mermaid
erDiagram
 PROFILES ||--o{ ENROLMENTS : has
 COURSES ||--o{ ENROLMENTS : grants
 COURSES ||--o{ MODULES : contains
 MODULES ||--o{ LESSONS : contains
 LESSONS ||--o{ LESSON_RESOURCES : has
 COURSES ||--o{ LIVE_SESSIONS : schedules
 PROFILES ||--o{ PAYMENTS : makes
 COURSES ||--o{ PAYMENTS : purchased
 PROFILES ||--o{ LESSON_PROGRESS : tracks
 LESSONS ||--o{ LESSON_PROGRESS : records
```

## Tables

### `profiles`
`id` (UUID, references `auth.users.id`), `full_name`, `avatar_path`, `role` (`student`, `instructor`, `admin`), timestamps. Users must not be able to promote their own role.

### `courses`
`id`, `title`, unique `slug`, `short_description`, `description`, `level`, `thumbnail_path`, `price_amount` (integer minor currency units), `currency`, nullable `access_duration_days`, `status` (`draft`, `published`, `archived`), `created_by`, timestamps.

### `modules`
`id`, `course_id`, `title`, nullable `description`, `sort_order`.

### `lessons`
`id`, `module_id`, `title`, `lesson_type` (`video`, `audio`, `text`, `live_info`), nullable `body`, nullable `video_provider` and `video_asset_id`, nullable `duration_seconds`, `is_preview`, `status`, `sort_order`.

### `lesson_resources`
`id`, `lesson_id`, `title`, `storage_path`, `mime_type`, `is_downloadable`, `sort_order`.

### `payments`
`id`, `user_id`, `course_id`, `provider`, unique `provider_reference`, `amount`, `currency`, `status` (`pending`, `successful`, `failed`, `refunded`), nullable `verified_at`, timestamps. Never store card numbers, CVV or raw payment credentials.

### `enrolments`
`id`, `user_id`, `course_id`, nullable `payment_id` (admin grants may have none), `status` (`active`, `revoked`, `expired`), nullable `starts_at`/`ends_at`, nullable `granted_by`, `created_at`. Decide whether repeat enrolments/cohorts require a different uniqueness rule before migration.

### `lesson_progress`
`id`, `user_id`, `lesson_id`, `status` (`not_started`, `in_progress`, `completed`), nullable `last_position_seconds` and `completed_at`, `updated_at`. Unique `(user_id, lesson_id)`.

### `live_sessions`
`id`, `course_id`, `title`, nullable `description`, `instructor_id`, `starts_at`, `ends_at`, `timezone`, `meeting_provider`, private `meeting_url`, `status` (`scheduled`, `completed`, `cancelled`), timestamps.

### `live_attendance`
`id`, `live_session_id`, `user_id`, `status` (`registered`, `attended`, `absent`), nullable `joined_at`/`left_at`. Unique `(live_session_id, user_id)`.

### `payment_webhook_events`
`id`, `provider`, `provider_event_id`, `received_at`, nullable `processed_at`, `processing_status`. Unique `(provider, provider_event_id)` for idempotency.

## Access policy outline
- Public: read published course catalogue only.
- Student: read own profile-safe fields, payments, enrolments and progress.
- Enrolled student: read published lessons/resources and live-session details for active, unexpired courses.
- Instructor: manage only assigned courses/sessions if instructor roles are enabled.
- Admin: manage catalogue, content, enrolments and operations.
- Payment/webhook writes: trusted server-side operations only.

Test RLS with anonymous, student, instructor and admin accounts. UI hiding is not authorization.

## Potential later tables
`course_cohorts` if sessions belong to intakes; `orders`/`order_items` if checkout supports multiple courses; coupons, certificates, quizzes, subscriptions and reviews only when requirements are clear.
