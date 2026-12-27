"use strict";

const documents = [
  { id: "inc", title: "Certificate of Incorporation", category: "Legal", status: "verified", date: "Original received and reviewed · public copy not yet added", description: "The original Certificate of Incorporation is present in the Foundation records and has been reviewed. No approved redacted public PDF is attached yet.", file: "" },
  { id: "lic", title: "Section 8 Licence", category: "Legal", status: "verified", date: "Licence No. 146900 · dated 11 Aug 2023", description: "The Ministry of Corporate Affairs Section 8(1) licence has been received and reviewed. Licence number 146900, dated 11-08-2023. No approved redacted public PDF is attached yet.", file: "" },
  { id: "moa", title: "Memorandum of Association", category: "Legal", status: "verified", date: "e-MOA received and reviewed · public copy not yet added", description: "The signed e-MOA (Form INC-13) has been received and reviewed. It records the Foundation’s charitable objects and incorporation provisions. No approved redacted public copy is attached yet.", file: "" },
  { id: "aoa", title: "Articles of Association", category: "Legal", status: "verified", date: "Original received and reviewed · public copy not yet added", description: "The Foundation’s e-AOA has been received and reviewed. No approved public copy is attached yet.", file: "" },
  { id: "pan", title: "Company PAN (e-PAN)", category: "Tax", status: "verified", date: "e-PAN digitally signed · public redacted copy pending", description: "The Income Tax Department e-PAN has been received and reviewed. It identifies JEEOWELFARE FOUNDATION and shows formation date 11-08-2023. PAN number and QR code are intentionally not displayed. Keep the original in private storage; publish only a masked copy if approved.", file: "" },
  { id: "12ab", title: "12AB Provisional Registration Order (Form 10AC)", category: "Tax", status: "provisional", date: "Order dated 24-02-2024 · AY 2024-25 to AY 2026-27", description: "Form 10AC provisional registration order reviewed. The order grants provisional registration under section 12A for AY 2024-25 through AY 2026-27. This is not represented as a regular/final 12AB registration. Public redacted copy pending.", file: "" },
  { id: "80g", title: "80G Provisional Approval Order (Form 10AC)", category: "Tax", status: "provisional", date: "Order dated 24-02-2024 · AY 2024-25 to AY 2026-27", description: "Form 10AC provisional approval order reviewed. The order grants provisional approval under section 80G for AY 2024-25 through AY 2026-27. This is not represented as regular/final 80G approval. Public redacted copy pending.", file: "" },
  { id: "darpan", title: "NGO Darpan Registration", category: "Governance", status: "verified", date: "DARPAN ID: UP/2023/0354420 · Generated 24 Aug 2023", description: "Verified from the Foundation’s NGO Darpan portal screenshot: JEEOWELFARE FOUNDATION, Varanasi, Uttar Pradesh; Registration Year 2023; DARPAN ID UP/2023/0354420; Date of Generation 24-08-2023; DARPAN ID Status: Active. The public certificate/document file has not yet been attached.", file: "" },
  { id: "tan", title: "TAN Allotment Letter", category: "Tax", status: "verified", date: "TAN allotted · 11 Aug 2023", description: "The Income Tax Department TAN allotment letter has been received and reviewed. The TAN is not displayed in this public catalogue. Keep the original letter in private storage and publish only a redacted copy if approved.", file: "" },
  { id: "itrv", title: "ITR-V Verification Form (AY 2026-27)", category: "Financial", status: "review", date: "Submitted 21 Nov 2026 · verification pending", description: "The uploaded document is an ITR-V, not a completed return acknowledgement. Its own instructions state that return verification is pending and it is not evidence of completed filing. Keep it private; update this status only after successful e-verification and downloading the final acknowledgement.", file: "" },
  { id: "csr1", title: "CSR-1 Registration", category: "CSR", status: "review", date: "Application submitted · certificate pending", description: "CSR-1 application has been submitted. Publish the registration certificate only after it is issued.", file: "" },
  { id: "audit", title: "Audited Financial Statements", category: "Financial", status: "pending", date: "Latest year pending", description: "Add CA-approved public balance sheet, income and expenditure account and auditor report.", file: "" },
  { id: "activity", title: "Project & Activity Reports", category: "Projects", status: "pending", date: "Evidence compilation pending", description: "Add verified reports with dates, locations, beneficiaries and outcomes.", file: "" }
];

const statusLabels = {
  available: "Available",
  pending: "Public copy pending",
  review: "Verification pending",
  verified: "Verified · public copy pending",
  provisional: "Provisional registration"
};

const grid = document.querySelector("#docs");
const modal = document.querySelector("#modal");
const closeButton = document.querySelector("#close");
const searchInput = document.querySelector("#search");
const categoryFilter = document.querySelector("#category");
const statusFilter = document.querySelector("#status");
let previouslyFocused = null;
const pageRegions = [
  window.document.querySelector(".site-header"),
  window.document.querySelector("main"),
  window.document.querySelector(".site-footer")
].filter(Boolean);

function textElement(tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const category = categoryFilter.value;
  const status = statusFilter.value;
  const rows = documents.filter((record) => {
    const matchesCategory = category === "all" || record.category === category;
    const matchesStatus = status === "all" || record.status === status;
    const searchable = `${record.title} ${record.description} ${record.date} ${record.category}`.toLocaleLowerCase();
    return matchesCategory && matchesStatus && searchable.includes(query);
  });

  grid.replaceChildren();
  if (rows.length === 0) {
    grid.append(textElement("div", "empty", "No documents match your search. Try another keyword or filter."));
    return;
  }

  rows.forEach((record) => {
    const card = textElement("article", "doc", "");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View details for ${record.title}`);
    card.dataset.id = record.id;
    card.append(
      textElement("span", `pill ${record.status}`, statusLabels[record.status] || "Status not set"),
      textElement("h3", "", record.title),
      textElement("p", "", record.description),
      textElement("small", "", `${record.category} · ${record.date}　↗`)
    );
    card.addEventListener("click", () => showDocument(record.id));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showDocument(record.id);
      }
    });
    grid.append(card);
  });
}

function showDocument(id) {
  const record = documents.find((item) => item.id === id);
  if (!record) return;

  previouslyFocused = window.document.activeElement;
  window.document.querySelector("#mcat").textContent = `${record.category} · ${statusLabels[record.status] || "Status not set"}`;
  window.document.querySelector("#mtitle").textContent = record.title;
  window.document.querySelector("#mdesc").textContent = record.description;
  window.document.querySelector("#mmeta").textContent = record.date;

  const link = window.document.querySelector("#mlink");
  const hasPublicFile = typeof record.file === "string" && record.file.trim().length > 0;
  link.hidden = !hasPublicFile;
  if (hasPublicFile) {
    link.href = record.file;
    link.rel = "noopener noreferrer";
  } else {
    link.removeAttribute("href");
  }

  modal.setAttribute("aria-hidden", "false");
  pageRegions.forEach((region) => { region.inert = true; });
  modal.hidden = false;
  closeButton.focus();
}

function closeModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  pageRegions.forEach((region) => { region.inert = false; });
  if (previouslyFocused && typeof previouslyFocused.focus === "function") {
    previouslyFocused.focus();
  }
  previouslyFocused = null;
}

searchInput.addEventListener("input", render);
categoryFilter.addEventListener("change", render);
statusFilter.addEventListener("change", render);
closeButton.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
window.document.addEventListener("keydown", (event) => {
  if (modal.hidden) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeModal();
    return;
  }

  if (event.key !== "Tab") return;

  const focusable = [...modal.querySelectorAll(
    'a[href]:not([hidden]), button:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"]):not([hidden])'
  )].filter((element) => element.getClientRects().length > 0);

  if (focusable.length === 0) {
    event.preventDefault();
    closeButton.focus();
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && window.document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && window.document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

window.document.querySelector("#year").textContent = String(new Date().getFullYear());
render();
