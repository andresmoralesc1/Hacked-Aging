# Security Specification — Hacked Aging Firestore Rules

## 1. Data Invariants
1. **Default Deny**: No document is readable or writable unless explicitly matched and permitted.
2. **Verified Identity**: Authenticated user writes require `request.auth != null && request.auth.token.email_verified == true`.
3. **Zero Self-Assigned Privilege**: No user can create or update their own `role` to `"admin"`, modify their `status`, or write to `/admins/{uid}`.
4. **Bootstrapped Owner Admin**: `losabe.nadie@gmail.com` is recognized as admin ONLY when `request.auth.token.email_verified == true`.
5. **PII Isolation**: `/users/{userId}` is only readable by `isOwner(userId)` or `isAdmin()`. `/leads` and `/contactMessages` are strictly unreadable/unlistable to non-admins.
6. **Strict List Enforcement**: `allow list` on `/assessments` and `/goals` strictly verifies `resource.data.userId == request.auth.uid || isAdmin()`.
7. **Temporal & Structural Integrity**: All `createdAt` / `updatedAt` timestamps must equal `request.time`. All string fields enforce `.size()` bounds. All IDs match `^[a-zA-Z0-9_\-]+$`.
8. **Shadow-Field Prevention**: Every `create` verifies `keys().hasAll(...)` and `keys().hasOnly(...)`; every `update` verifies `diff().affectedKeys().hasOnly(...)` and runs `isValid[Entity](incoming())`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Self-Admin Escalation on Create**: User creates `/users/u1` with `{ role: "admin" }` → `PERMISSION_DENIED`.
2. **Role Tampering on Update**: User updates `/users/u1` changing `role` from `"user"` to `"admin"` → `PERMISSION_DENIED`.
3. **Shadow Field Injection**: User updates `/users/u1` adding `{ isVerified: true }` → `PERMISSION_DENIED`.
4. **Unverified Admin Email Spoof**: Request with `email: "losabe.nadie@gmail.com"` and `email_verified: false` reads `/leads` → `PERMISSION_DENIED`.
5. **Cross-User PII Read**: User `u2` reads `/users/u1` → `PERMISSION_DENIED`.
6. **Cross-User Assessment Spoof**: User `u2` creates `/assessments/a1` with `{ userId: "u1" }` → `PERMISSION_DENIED`.
7. **Unscoped Assessment List**: User `u2` queries `/assessments` without `where('userId', '==', 'u2')` → `PERMISSION_DENIED`.
8. **Forged Timestamp**: User creates `/goals/g1` with client `Date.now()` instead of `request.time` → `PERMISSION_DENIED`.
9. **Oversized String Poisoning**: Guest creates `/contactMessages/m1` with `message` of 10,000 chars → `PERMISSION_DENIED`.
10. **Lead Read Scraping**: Unauthenticated or standard user lists `/leads` → `PERMISSION_DENIED`.
11. **Admin Grant Injection**: Standard user writes `/admins/u1` → `PERMISSION_DENIED`.
12. **Terminal State Bypass on Goal**: User updates completed goal `status` or mutates `userId`/`createdAt` → `PERMISSION_DENIED`.
