# Phase 2 — Secure Admin Panel & Document Management

## Objective
Add authenticated administration for JEEO WELFARE Foundation so authorised staff can manage document metadata and securely store restricted files without exposing them through the public GitHub Pages site.

## Critical security boundary
The current GitHub Pages site is a public static website. It must remain a public-facing information portal only.

- Never put admin passwords, API secrets, database credentials, private files, PAN/Aadhaar scans, signatures, bank records, or unredacted tax documents in this repository.
- Do not implement a client-side password gate as an admin security control.
- Do not store private document bytes in the public repository or GitHub Pages.
- The admin application must run on a server/backend with server-side authentication and authorisation.
- Private files must be stored in private object/file storage with access controls; downloads must be authorised by the backend and use short-lived links where appropriate.
- Use HTTPS, secure session cookies, CSRF protection, input validation, audit logging, backups, and least-privilege access.

## Proposed components
1. **Public portal (existing GitHub Pages):** displays only approved public/redacted documents and public metadata.
2. **Admin application (separate protected deployment):** login, role-based access, document metadata, upload/review/publish workflow, and audit trail.
3. **Backend API:** validates sessions and permissions, handles uploads, creates authorised download links, and exposes only approved public metadata to the public portal.
4. **Database:** stores users, roles, document metadata, publication status, version history, and audit events.
5. **Private file storage:** stores restricted originals outside GitHub and outside the public website.

## Roles
- **Administrator:** manages users, roles, settings, and all document records.
- **Document Manager:** uploads files, edits metadata, and submits records for approval.
- **Approver/Trustee:** reviews and approves or rejects publication.
- **Public visitor:** can view only published public records and approved public files.

## Document workflow
Draft → Uploaded to private storage → Review → Approved for publication → Public copy published.

A public copy must be a separately reviewed and redacted file. Approval of a public copy must never expose the confidential original.

## Initial document record fields
- Title
- Category (Legal, Tax, CSR, Governance, Financial, Projects)
- Description
- Document date
- Valid-from and valid-until dates, where applicable
- Visibility (Public / Restricted)
- Status (Draft / In Review / Approved / Published / Archived)
- Storage reference (private; never expose in public API)
- Public file URL (only for approved public copies)
- Uploaded by, reviewed by, approved by
- Created and updated timestamps
- Version number

## Delivery stages
### Phase 2A — Platform and backend selection
Confirm the backend hosting environment, application framework, database, and private file-storage provider.

### Phase 2B — Authentication and access control
Implement secure sign-in, password hashing through a maintained identity framework, role-based access, session management, and account recovery.

### Phase 2C — Document management
Implement metadata CRUD, private uploads, file validation, versioning, and audit events.

### Phase 2D — Approval and public publishing
Implement reviewer approval and publish only approved redacted copies to the public portal.

### Phase 2E — Security and operational testing
Test access-control boundaries, upload restrictions, CSRF, session expiry, backup/restore, and audit logging.

## Current status
Phase 2 has started with this architecture baseline. No admin login or private upload feature is deployed yet. Implementation must wait until the backend hosting and stack are confirmed.
