# Security Specification & Payload-First TDD

## 1. Data Invariants
1. **Strict Ownership & PII Isolation**: Every user document (`/users/{userId}`) and all subcollections (`/examResults`, `/schoolResults`, `/customFiles`, `/customLessons`, `/warmupSessions`) belong strictly to `{userId}`. Only the authenticated, email-verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`) may read or write their documents. No blanket `list` is allowed on `/users`.
2. **Parent Existence (Master Gate)**: All subcollection writes (`examResults`, `schoolResults`, `customFiles`, `customLessons`, `warmupSessions`) verify `exists(/databases/$(database)/documents/users/$(userId))` and `incoming().ownerId == request.auth.uid`.
3. **Immutable Ownership & Creation Timestamps**: `uid`, `ownerId`, and `createdAt` cannot be modified after creation.
4. **Server Time Enforcement**: `createdAt`, `updatedAt`, and `completedAt` must equal `request.time`.
5. **Bounded Strings & Arrays**: All strings have explicit `.size()` caps, IDs match `^[a-zA-Z0-9_\-]+$`, and arrays (`masteredCards <= 500`, `completedWarmups <= 200`, `completedLessons <= 300`, `lessonIds <= 50`, `formulas <= 50`, `exercises <= 50`, `selectedLessonIds <= 30`) are strictly bounded.
6. **Immutable Exam Results**: Completed exam records (`examResults`) are immutable once recorded (cannot be tampered via `update`).

## 2. The "Dirty Dozen" Adversarial Payloads
1. Unauthenticated read/write on `/users/student1` -> `PERMISSION_DENIED`
2. Cross-user read on `/users/otherUid` -> `PERMISSION_DENIED`
3. Unverified email user writing `/users/{uid}` -> `PERMISSION_DENIED`
4. Shadow/ghost field injection (`isAdmin: true`) in `/users/{uid}` -> `PERMISSION_DENIED`
5. Identity spoofing (`uid: "other"`) on `/users/{uid}` create -> `PERMISSION_DENIED`
6. Forged past timestamp (`createdAt: "2020-01-01"`) on create -> `PERMISSION_DENIED`
7. Oversized ID path poisoning (`1.5KB` string doc ID) -> `PERMISSION_DENIED`
8. Type mismatch on `theme` (`"neon-cyberpunk"`) -> `PERMISSION_DENIED`
9. Updating immutable `createdAt` or `uid` on `/users/{uid}` -> `PERMISSION_DENIED`
10. Modifying completed `examResults/{resultId}` score via `update` -> `PERMISSION_DENIED`
11. Writing subcollection `schoolResults` with `ownerId != request.auth.uid` -> `PERMISSION_DENIED`
12. Querying `allow list` on `/users` collection -> `PERMISSION_DENIED`
