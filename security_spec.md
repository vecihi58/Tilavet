# Security Spec — Tilavet

## Data Invariants
1. Only the verified site owner (`ibrahimtornuk@gmail.com` with `email_verified == true` or UID present in `/admins/{uid}`) may read `/analytics` and `/surahStats`, moderate `/comments`, or update `/settings/site`.
2. Visitors may create a comment only with `status == 'pending'`, no extra fields, no PII (`email`, `phone`), `authorName` 2–60 chars, `text` 5–800 chars, and `surahNumber` in `0..114`.
3. Public `list`/`get` on `/comments` returns only documents where `status == 'approved'`.
4. `adsensePublisherId` must be empty or match `^ca-pub-[0-9]{10,20}$`; AdSense slot IDs must be empty or numeric (`^[0-9]{5,20}$`).
5. `/analytics/{dayId}` and `/surahStats/{surahId}` accept only strict `+1` increments from visitors with server timestamps (`request.time`), and cannot be read or listed by non-admins.
6. All timestamps (`createdAt`, `updatedAt`) are strictly verified against `request.time`.

## Dirty Dozen Payloads (Must All Be Denied)
1. Non-admin updating `/settings/site` (`adsensePublisherId: 'ca-pub-9999999999999999'`).
2. Admin saving malicious `adsensePublisherId: '"><script>alert(1)</script>'`.
3. Visitor creating comment with `status: 'approved'` (bypassing moderation).
4. Visitor creating comment with shadow field `isAdmin: true`.
5. Visitor creating comment with `text` > 800 characters.
6. Unverified email spoofing `ibrahimtornuk@gmail.com` with `email_verified: false`.
7. Non-admin reading `/analytics/2026-12-25` or listing `/analytics`.
8. Non-admin updating `/analytics/2026-12-25` with `views: +500` spike.
9. Visitor setting client-forged `createdAt` timestamp on `/comments`.
10. Visitor injecting 1.5KB junk document ID into `/comments/{id}`.
11. Non-admin deleting or updating an existing comment.
12. Non-admin writing to `/admins/{uid}`.
