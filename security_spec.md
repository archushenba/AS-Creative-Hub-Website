# Security Specification — AS Creative Hub

## 1. Data Invariants
1. **Default Deny**: No Firestore collection or subcollection is accessible unless explicitly permitted.
2. **Verified Admin Gate**: Admin privileges are granted ONLY when `request.auth != null && request.auth.token.email_verified == true` and either the email matches a bootstrapped studio owner (`archanacare37@gmail.com` or `ascreativehub88@gmail.com`) OR `/admins/$(request.auth.uid)` exists.
3. **No Self-Assigned Admin**: Users creating or updating `/users/{userId}` may only set `role` to `'student'` or `'client'`, never `'admin'`, and cannot change `role` on update without admin privilege.
4. **PII Isolation**: `/users/{userId}`, `/enrollments/{enrollmentId}`, and `/inquiries/{inquiryId}` restrict `get` and `list` strictly to `owner` (`uid` match) or `admin`. Public certificate verification allows `get` by exact `certId` only and prohibits public `list` scraping.
5. **Strict Schemas & Shadow Field Blocking**: Every `create` and `update` invokes an `isValid[Entity]()` blueprint checking required keys (`hasAll`), allowed keys (`hasOnly`), field types, string `.size()` bounds, integer ranges, and server timestamp equality (`request.time`).
6. **Immutable Ownership & Timestamps**: `uid`, `studentId`, `ownerId`, and `createdAt` cannot change on update.
7. **Approved-Only Public Content**: Unauthenticated visitors reading `/articles` or `/testimonials` can only retrieve documents where `published == true` or `approved == true`.
8. **Safe Guest Inquiries**: Guest bookings on `/inquiries` require `ownerId == 'guest'`, `status == 'submitted'`, `invoiceStatus == 'none'`, `paymentStatus == 'unpaid'`, and forbid setting quotation/delivery fields.

## 2. The "Dirty Dozen" Attack Payloads
1. **Self-assigned admin profile**: `POST /users/{uid}` with `role: "admin"`.
2. **Role escalation update**: `PATCH /users/{uid}` changing `role` from `"student"` to `"admin"`.
3. **Shadow field on inquiry**: `POST /inquiries/{id}` injecting `isVerified: true` or `approved: true`.
4. **Fake email spoofing admin**: Authenticated request with `email: "ascreativehub88@gmail.com"` and `email_verified: false`.
5. **Cross-user PII read**: Student A calling `get /users/{studentBUid}`.
6. **Unscoped inquiries list scrape**: Client calling `list /inquiries` without `where("ownerId", "==", uid)`.
7. **Student issuing self certificate**: `POST /certificates/AS-FAKE-001` as a student.
8. **Certificate public list scrape**: Unauthenticated `list /certificates`.
9. **Enrollment progress tampering**: Student updating `progressPercent: 100` or `status: "completed"` on their own enrollment.
10. **Client-forged timestamp**: `POST /inquiries/{id}` with `createdAt` set in the past/future instead of `request.time`.
11. **ID poisoning / oversized string**: `POST /inquiries/bad$id!...` or `description` length > 2000 characters.
12. **Draft article / unapproved testimonial leak**: Public `get` or `list` returning `published: false` or `approved: false` items.

All 12 payloads MUST evaluate to `PERMISSION_DENIED`.
