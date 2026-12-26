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
### Phase 2A — Platform and backend selection (DECIDED)

**Selected stack: Microsoft Azure + ASP.NET Core + SQL Server**

- **Backend/API and admin web app:** ASP.NET Core on Azure App Service, targeting **.NET 10 LTS**.
- **Relational database:** Azure SQL Database.
- **Private document storage:** Azure Blob Storage in a private container; public blob access disabled.
- **Secrets and encryption keys:** Azure Key Vault.
- **Service-to-service authentication:** Managed Identity wherever supported, avoiding credentials in source code.
- **Authentication:** ASP.NET Core Identity with secure server-side sessions and role-based authorisation. Require MFA for privileged accounts where supported.
- **Public portal:** Keep the current GitHub Pages site; it consumes only a deliberately limited public API or approved public file links.

**Why this choice:** It matches the Foundation developer's existing ASP.NET Core, C# and SQL Server experience, supports server-side access controls, and keeps confidential storage outside the public GitHub repository. Use .NET 10 LTS rather than .NET 8: Microsoft lists .NET 8 support as ended on November 10, 2026, while .NET 10 LTS is supported through November 14, 2028. [Microsoft support policy](https://learn.microsoft.com/en-us/dotnet/articles/core/versions/lts-current).

**Cost control:** Azure is managed and scalable, but it is not automatically free. Before provisioning production resources, estimate monthly App Service, SQL Database, storage, bandwidth, backup and Key Vault costs in the Azure Pricing Calculator. Start with a small non-production environment and do not upload real confidential records until security tests and access policies are verified.

**Deployment boundary:** Do not deploy a real admin portal with placeholder credentials or sample secrets. Use separate development and production settings, HTTPS, restricted admin access, backups, monitoring and a documented recovery process.
### Phase 2B — Authentication and access control
Implement secure sign-in, password hashing through a maintained identity framework, role-based access, session management, and account recovery.

### Phase 2C — Document management
Implement metadata CRUD, private uploads, file validation, versioning, and audit events.

### Phase 2D — Approval and public publishing
Implement reviewer approval and publish only approved redacted copies to the public portal.

### Phase 2E — Security and operational testing
Test access-control boundaries, upload restrictions, CSRF, session expiry, backup/restore, and audit logging.

## Current status
- Phase 2 architecture baseline committed.
- Phase 2A technology decision completed: Azure + ASP.NET Core + Azure SQL + private Blob Storage + Key Vault.
- No admin login, backend API, database, or private upload feature has been deployed yet.
- Next: create the ASP.NET Core solution structure and threat-model the login/upload/publish flows. Provisioning Azure resources and enabling production access must be done only after cost review and secure configuration.
