"use strict";

const documents = [
  {
    id: "inc",
    title: "Certificate of Incorporation",
    category: "Legal",
    status: "verified",
    date: "Original received and reviewed · public copy not yet added",
    description: "The original Certificate of Incorporation is present in the Foundation records and has been reviewed. No approved redacted public PDF is attached yet.",
    file: ""
  },
  {
    id: "lic",
    title: "Section 8 Licence",
    category: "Legal",
    status: "verified",
    date: "Licence No. 146900 · dated 11 Aug 2023",
    description: "The Ministry of Corporate Affairs Section 8(1) licence has been received and reviewed. Licence number 146900, dated 11-08-2023. No approved redacted public PDF is attached yet.",
    file: ""
  },
  {
    id: "moa",
    title: "Memorandum of Association",
    category: "Legal",
    status: "verified",
    date: "e-MOA received and reviewed · public copy not yet added",
    description: "The signed e-MOA (Form INC-13) has been received and reviewed. It records the Foundation’s charitable objects and incorporation provisions. No approved redacted public copy is attached yet.",
    file: ""
  },
  {
    id: "aoa",
    title: "Articles of Association",
    category: "Legal",
    status: "verified",
    date: "Original received and reviewed · public copy not yet added",
    description: "The Foundation’s e-AOA has been received and reviewed. No approved public copy is attached yet.",
    file: ""
  },
  {
    id: "pan",
    title: "Company PAN (e-PAN)",
    category: "Tax",
    status: "verified",
    date: "e-PAN digitally signed · public redacted copy pending",
    description: "The Income Tax Department e-PAN has been received and reviewed. It identifies JEEOWELFARE FOUNDATION and shows formation date 11-08-2023. PAN number and QR code are intentionally not displayed. Keep the original in private storage; publish only a masked copy if approved.",
    file: ""
  },
  {
    id: "12ab",
    title: "12AB Provisional Registration Order (Form 10AC)",
    category: "Tax",
    status: "provisional",
    date: "Order dated 24-02-2024 · AY 2024-25 to AY 2026-27",
    description: "Form 10AC provisional registration order reviewed. The order grants provisional registration under section 12A for AY 2024-25 through AY 2026-27. This is not represented as a regular/final 12AB registration. Public redacted copy pending.",
    file: ""
  },
  {
    id: "80g",
    title: "80G Provisional Approval Order (Form 10AC)",
    category: "Tax",
    status: "provisional",
    date: "Order dated 24-02-2024 · AY 2024-25 to AY 2026-27",
    description: "Form 10AC provisional approval order reviewed. The order grants provisional approval under section 80G for AY 2024-25 through AY 2026-27. This is not represented as regular/final 80G approval. Public redacted copy pending.",
    file: ""
  },
  {
    id: "darpan",
    title: "NGO Darpan Registration",
    category: "Governance",
    status: "verified",
    date: "DARPAN ID: UP/2023/0354420 · Generated 24 Aug 2023",
    description: "Verified from the Foundation’s NGO Darpan portal screenshot: JEEOWELFARE FOUNDATION, Varanasi, Uttar Pradesh; Registration Year 2023; DARPAN ID UP/2023/0354420; Date of Generation 24-08-2023; DARPAN ID Status: Active. The public certificate/document file has not yet been attached.",
    file: ""
  },
  {
    id: "tan",
    title: "TAN Allotment Letter",
    category: "Tax",
    status: "verified",
    date: "TAN allotted · 11 Aug 2023",
    description: "The Income Tax Department TAN allotment letter has been received and reviewed. The TAN is not displayed in this public catalogue. Keep the original letter in private storage and publish only a redacted copy if approved.",
    file: ""
  },
  {
    id: "itrv",
    title: "ITR-V Verification Form (AY 2026-27)",
    category: "Financial",
    status: "review",
    date: "Submitted 21 Nov 2026 · verification pending",
    description: "The uploaded document is an ITR-V, not a completed return acknowledgement. Its own instructions state that return verification is pending and it is not evidence of completed filing. Keep it private; update this status only after successful e-verification and downloading the final acknowledgement.",
    file: ""
  },
  {
    id: "csr1",
    title: "CSR-1 Registration",
    category: "CSR",
    status: "review",
    date: "Application submitted · certificate pending",
    description: "CSR-1 application has been submitted. Publish the registration certificate only after it is issued.",
    file: ""
  },
  {
    id: "audit",
    title: "Audited Financial Statements",
    category: "Financial",
    status: "pending",
    date: "Latest year pending",
    description: "Add CA-approved public balance sheet, income and expenditure account and auditor report.",
    file: ""
  },
  {
    id: "activity",
    title: "Project & Activity Reports",
    category: "Projects",
    status: "pending",
    date: "Evidence compilation pending",
    description: "Add verified reports with dates, locations, beneficiaries and outcomes.",
    file: ""
  }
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

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const category = categoryFilter.value;
  const status = statusFilter.value;

  const rows = documents.filter((document) => {
    const matchesCategory = category === "all" || document.category === category;
    const matchesStatus = status === "all" || document.status === status;
    const searchableText = `${document.title} ${document.description} ${document.date} ${document.category}`.toLocaleLowerCase();
    return matchesCategory && matchesStatus && searchableText.includes(query);
  });

  grid.replaceChildren();

  if (rows.length === 0) {
    grid.append(createTextElement("div", "empty", "No documents match your search. Try another keyword or filter."));
    return;
  }

  rows.forEach((document) => {
    const card = createTextElement("article", "doc", "");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View details for ${document.title}`);
    card.dataset.id = document.id;

    card.append(
      createTextElement("span", `pill ${document.status}`, statusLabels[document.status] || "Status not set"),
      createTextElement("h3", "", document.title),
      createTextElement("p", "", document.description),
      createTextElement("small", "", `${document.category} · ${document.date}　↗`)
    );

    card.addEventListener("click", () => showDocument(document.id));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showDocument(document.id);
      }
    });

    grid.append(card);
  });
}

function showDocument(id) {
  const document = documents.find((item) => item.id === id);
  if (!document) return;

  previouslyFocused = document.activeElement || document.querySelector(`[data-id="${CSS.escape(id)}"]`);
  document.querySelector("#mcat").textContent = `${document.category} · ${statusLabels[document.status] || "Status not set"}`;
  document.querySelector("#mtitle").textContent = document.title;
  document.querySelector("#mdesc").textContent = document.description;
  document.querySelector("#mmeta").textContent = document.date;

  const link = document.querySelector("#mlink");
  const hasPublicFile = typeof document.file === "string" && document.file.trim().length > 0;
  link.hidden = !hasPublicFile;
  if (hasPublicFile) {
    link.href = document.file;
    link.rel = "noopener noreferrer";
  } else {
    link.removeAttribute("href");
  }

  modal.hidden = false;
  closeButton.focus();
}

function closeModal() {
  if (modal.hidden) return;
  modal.hidden = true;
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
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
render();
