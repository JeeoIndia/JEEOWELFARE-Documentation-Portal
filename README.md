# JEEOWELFARE Foundation — Documentation Portal (Phase 1)

Responsive public-facing NGO information and document discovery portal. Built with HTML, CSS and vanilla JavaScript; deployable to GitHub Pages.

## Security boundary
GitHub Pages is public. This repository contains website code and a public document catalogue only. Do not commit confidential originals here. Full PAN/Aadhaar, personal director IDs, bank statements, cancelled cheques, unredacted ITRs, signatures and other sensitive records must remain in encrypted, access-controlled private storage. Hidden links and client-side passwords do not secure files.

## Structure
- index.html — homepage and document library
- assets/css/style.css — responsive styling
- assets/js/app.js — document catalogue, search and filters
- pages/governance.html — governance guidance
- documents/ — add only approved, redacted public files
- private/README.md — safety guidance; never place confidential files here

## Add a public document
1. Verify the document and approve public disclosure.
2. Redact sensitive personal/banking details where necessary.
3. Upload the public copy under the relevant documents subfolder.
4. Add/update its entry in the documents array in assets/js/app.js and set its file to a relative path.
5. Test locally, then commit.

## GitHub Pages
Repository Settings → Pages → Deploy from a branch → main → /(root) → Save. Wait for the deployment URL to appear.

This portal is not a legal, tax or CSR eligibility certification. Verify current registrations with authorities and qualified professionals.