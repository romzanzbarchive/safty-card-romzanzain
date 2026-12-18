/* ================= DATE LOGIC (+1 YEAR LEAP-SAFE) ================= */
const pad2 = (n) => String(n).padStart(2, "0");
function fmtDDMMYYYY(d) {
  return `${pad2(d.getDate())}-${pad2(d.getMonth() + 1)}-${d.getFullYear()}`;
}
function addOneYearSafe(d) {
  const y = d.getFullYear() + 1;
  const m = d.getMonth();
  const day = d.getDate();
  const maxDay = new Date(y, m + 1, 0).getDate();
  return new Date(y, m, Math.min(day, maxDay));
}
function computeAutoDates() {
  const today = new Date();
  const expiry = addOneYearSafe(today);
  return { issue: fmtDDMMYYYY(today), expiry: fmtDDMMYYYY(expiry) };
}

/* ================= REFERENCE LOGOS (INLINE SVG) ================= */
const svgUri = (svg) => "data:image/svg+xml;utf8," + encodeURIComponent(svg.trim());

const DEFAULT_LOGOS = {
  tuvsud: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 64 64">
      <polygon points="32,4 58,18 58,46 32,60 6,46 6,18" fill="#0b3d6b"/>
      <polygon points="32,12 50,22 50,42 32,52 14,42 14,22" fill="none" stroke="#ffffff" stroke-width="3"/>
      <path d="M22 32 L30 40 L44 24" stroke="#38bdf8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `),
  uvgulf: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="58" height="46" viewBox="0 0 104 64">
      <g fill="#0a4d8c">
        <circle cx="20" cy="32" r="11"/>
        <circle cx="40" cy="32" r="11"/>
        <rect x="8" y="26" width="6" height="12" rx="2"/>
        <rect x="14" y="18" width="6" height="28" rx="2"/>
        <rect x="22" y="15" width="6" height="34" rx="2"/>
        <rect x="30" y="19" width="6" height="26" rx="2"/>
        <rect x="38" y="26" width="6" height="12" rx="2"/>
      </g>
      <circle cx="20" cy="32" r="4.5" fill="#eaf4fc"/>
      <circle cx="40" cy="32" r="4.5" fill="#eaf4fc"/>
      <text x="54" y="40" font-size="22" font-weight="900" font-style="italic" fill="#0077c8" font-family="Arial">UV</text>
      <text x="79" y="40" font-size="22" font-weight="900" font-style="italic" fill="#00a0e3" font-family="Arial">GULF</text>
      <text x="55" y="52" font-size="8.5" font-weight="700" fill="#003366" font-family="Arial">INSPECTION &amp; TRAINING</text>
    </svg>
  `),
  inspectify: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="46" height="46" viewBox="0 0 64 64">
      <path d="M8 14 L32 28 L56 14 L56 26 L32 40 L8 26 Z" fill="#0f2e4a"/>
      <path d="M8 31 L32 45 L56 31 L56 39 L32 53 L8 39 Z" fill="#74c2ab"/>
      <path d="M20 22 L32 29 L44 22" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.7"/>
    </svg>
  `),
  advanced: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 64 72">
      <polygon points="32,5 57,50 7,50" fill="#0099dd"/>
      <polygon points="32,19 44,43 20,43" fill="#ffffff"/>
      <polygon points="32,28 38,40 26,40" fill="#0099dd"/>
      <text x="32" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#0099dd" font-family="Arial">Advanced</text>
    </svg>
  `),
  leea: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="54" height="50" viewBox="0 0 72 60">
      <rect width="72" height="60" rx="6" fill="#1c3f94"/>
      <path d="M12 22 C20 10, 34 10, 42 22 C34 20, 20 20, 12 22 Z" fill="#ffffff"/>
      <path d="M30 38 C38 26, 52 26, 60 38 C52 36, 38 36, 30 38 Z" fill="#ffffff"/>
      <text x="36" y="53" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff" font-family="Arial" letter-spacing="1">LEEA</text>
    </svg>
  `),
  toveleeds: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 64 64">
      <rect x="6" y="6" width="52" height="52" rx="12" fill="#0284c7"/>
      <path d="M18 34 L32 20 L46 34" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M18 46 L32 32 L46 46" stroke="#7dd3fc" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `)
};

/* ================= STATE ================= */
const STORAGE_KEY = "pro_safety_id_card_state_v4";

const defaultState = {
  template: "tuvsud",
  cardSize: "fhd",
  customWidth: 680,
  pdfPage: "A4",
  fontFamily: "Arial, Helvetica, sans-serif",
  orgName: "TÜV SÜD for Safety Engineering",
  subtitleLocation: "Below Candidate Successfully Attended Mentioned Course",
  holderName: "ABDULRAHMAN ABDULLAH",
  idNo: "1118067493",
  certNo: "CLED-26AK-931",
  companyName: "INDIVIDUAL",
  roleLevel: "LIFTING SUPERVISOR",
  examinerLabel: "Examiner: Engr. Ziad",
  validationUrl: "https://www.verify-tuvsud.me",
  qrValidText: "VALID • VERIFIED SAFETY CERTIFICATION",
  issueDate: "",
  expiryDate: "",
  logoDataUrl: "",
  photoDataUrl: "",
  qrDataUrl: "",
  signatureDataUrl: ""
};

let state = { ...defaultState };

const DEFAULT_PHOTO = "data:image/svg+xml;utf8," + encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="160" height="190" viewBox="0 0 160 190">
    <rect width="160" height="190" fill="#e2e8f0"/>
    <circle cx="80" cy="68" r="34" fill="#94a3b8"/>
    <path d="M20 185 C20 130 140 130 140 185" fill="#94a3b8"/>
  </svg>
`);

const DEFAULT_SIGNATURE = "data:image/svg+xml;utf8," + encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="140" height="42" viewBox="0 0 140 42">
    <path d="M8 30 C25 5, 38 5, 48 28 C56 12, 70 10, 82 26 C95 16, 108 8, 132 20"
          stroke="#0f172a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </svg>
`);

/* ================= ELEMENT REFS ================= */
const els = {
  templateSelect: document.getElementById("templateSelect"),
  cardSizeSelect: document.getElementById("cardSizeSelect"),
  pdfPageSelect: document.getElementById("pdfPageSelect"),
  customWidthWrap: document.getElementById("customWidthWrap"),
  customWidth: document.getElementById("customWidth"),
  fontSelect: document.getElementById("fontSelect"),
  orgName: document.getElementById("orgName"),
  subtitleLocation: document.getElementById("subtitleLocation"),
  holderName: document.getElementById("holderName"),
  idNo: document.getElementById("idNo"),
  certNo: document.getElementById("certNo"),
  companyName: document.getElementById("companyName"),
  roleLevel: document.getElementById("roleLevel"),
  examinerLabel: document.getElementById("examinerLabel"),
  validationUrl: document.getElementById("validationUrl"),
  qrValidText: document.getElementById("qrValidText"),
  issueDate: document.getElementById("issueDate"),
  expiryDate: document.getElementById("expiryDate"),
  logoUpload: document.getElementById("logoUpload"),
  photoUpload: document.getElementById("photoUpload"),
  qrUpload: document.getElementById("qrUpload"),
  sigUpload: document.getElementById("sigUpload"),
  sigPad: document.getElementById("sigPad"),
  undoSigBtn: document.getElementById("undoSigBtn"),
  clearSigBtn: document.getElementById("clearSigBtn"),
  printBtn: document.getElementById("printBtn"),
  saveJsonBtn: document.getElementById("saveJsonBtn"),
  loadJsonInput: document.getElementById("loadJsonInput"),
  resetBtn: document.getElementById("resetBtn"),
  downloadQrBtn: document.getElementById("downloadQrBtn"),
  frontCard: document.getElementById("frontCard"),
  backCard: document.getElementById("backCard"),
  activeTemplateLabel: document.getElementById("activeTemplateLabel"),
  sizeBadge: document.getElementById("sizeBadge"),
  zoomSlider: document.getElementById("zoomSlider"),
  zoomLabel: document.getElementById("zoomLabel"),
  cardPairContainer: document.getElementById("cardPairContainer")
};

/* ================= DYNAMIC @PAGE ================= */
const printPageStyle = document.createElement("style");
printPageStyle.id = "printPageStyle";
printPageStyle.textContent = "@page { size: A4 portrait; margin: 12mm; }";
document.head.appendChild(printPageStyle);

/* ================= HELPERS ================= */
function safe(val, fallback = "—") {
  const s = String(val ?? "").trim();
  return s.length ? s : fallback;
}
function isExpiredDate(ddmmyyyy) {
  const parts = ddmmyyyy.split("-");
  if (parts.length !== 3) return false;
  const d = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
  return !isNaN(d) && d < new Date();
}
function getPhotoSrc() { return state.photoDataUrl || DEFAULT_PHOTO; }
function getSigSrc() { return state.signatureDataUrl || DEFAULT_SIGNATURE; }
function getValidUrl() { return safe(state.validationUrl, "https://example.com/verify"); }
function expiredBadgeHtml() { return isExpiredDate(state.expiryDate) ? `<div class="expired-banner">EXPIRED</div>` : ""; }
function getOrgLogo(templateKey) { return state.logoDataUrl || DEFAULT_LOGOS[templateKey] || DEFAULT_LOGOS.tuvsud; }

/* ================= QR ================= */
function buildQrPayload() {
  return [
    `URL:${getValidUrl()}`,
    `CERT:${safe(state.certNo, "N/A")}`,
    `EXP:${safe(state.expiryDate, "N/A")}`,
    `VALID:${safe(state.qrValidText, "VALID")}`
  ].join(" | ");
}
function renderQrInto(container) {
  if (!container) return;
  container.innerHTML = "";
  if (state.qrDataUrl) {
    const img = document.createElement("img");
    img.src = state.qrDataUrl; img.alt = "Official QR";
    container.appendChild(img); return;
  }
  if (typeof QRCode !== "undefined") {
    try {
      new QRCode(container, {
        text: buildQrPayload(), width: 220, height: 220,
        colorDark: "#000000", colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
      });
      return;
    } catch (err) { console.warn("QR fallback:", err); }
  }
  const img = document.createElement("img");
  img.src = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" + encodeURIComponent(buildQrPayload());
  container.appendChild(img);
}

/* ================= SIZE & PDF PAGE ================= */
function applySizeAndPage() {
  let widthPx = 680;
  if (state.cardSize === "fhd") widthPx = 680;
  else if (state.cardSize === "fullhd") widthPx = 960;
  else if (state.cardSize === "a4print") widthPx = 794;
  else if (state.cardSize === "cr80") widthPx = 323;
  else if (state.cardSize === "custom") widthPx = Math.max(240, Number(state.customWidth) || 680);

  document.documentElement.style.setProperty("--card-w", widthPx + "px");
  document.documentElement.style.setProperty("--font-family", state.fontFamily || "Arial, Helvetica, sans-serif");
  document.body.classList.toggle("size-cr80", state.cardSize === "cr80");

  const margin = state.pdfPage === "85.6mm 54mm" ? "0" : "12mm";
  printPageStyle.textContent = `@page { size: ${state.pdfPage}; margin: ${margin}; }`;
  els.sizeBadge.textContent = `Size: ${state.cardSize.toUpperCase()} (${widthPx}px) | PDF: ${state.pdfPage}`;
}

/* ================= TEMPLATE RENDERERS ================= */
function renderTuvSud() {
  const photo = getPhotoSrc(), sig = getSigSrc(), url = getValidUrl();
  const logo = getOrgLogo("tuvsud");

  els.frontCard.innerHTML = `
    ${expiredBadgeHtml()}
    <div style="display:flex;align-items:center;gap:10px;border-bottom:1.5px solid #000;padding-bottom:6px;margin-bottom:6px;">
      <img src="${logo}" alt="TÜV SÜD Logo" style="width:42px;height:42px;object-fit:contain;">
      <div style="flex:1;text-align:center;">
        <div class="company-title" style="margin:0;">${safe(state.orgName)}</div>
      </div>
    </div>
    <div class="top-warning">THIS IS NOT A DRIVER LICENSE</div>
    <div class="blue-banner">${safe(state.subtitleLocation)}</div>
    <div class="course-code">${safe(state.certNo)}</div>
    <div class="front-content">
      <div style="flex:1;padding-right:12px;">
        <div class="candidate-name">${safe(state.holderName)}</div>
        <div class="details-row"><span>Issue Date:</span><span class="val">${safe(state.issueDate)}</span></div>
        <div class="details-row"><span>Expiry Date:</span><span class="val">${safe(state.expiryDate)}</span></div>
        <div class="details-row"><span>ID No:</span><span class="val">${safe(state.idNo)}</span></div>
      </div>
      <div class="photo-box"><img src="${photo}" alt="Holder"></div>
    </div>
    <div class="bottom-blue">${safe(state.roleLevel)}</div>
  `;

  els.backCard.innerHTML = `
    ${expiredBadgeHtml()}
    <div class="back-title-lines">CHOOSE CERTAINTY ADD VALUE..</div>
    <div class="back-body">
      <div class="back-field">
        <div class="back-label">Company Name:</div>
        <div class="back-val">${safe(state.companyName)}</div>
      </div>
      <div class="back-field">
        <div class="back-label">Certified As:</div>
        <div class="back-val">${safe(state.roleLevel)}</div>
      </div>
      <div class="qr-sig-row">
        <div class="qr-box" id="qrTargetBack"></div>
        <img class="sig-img" src="${sig}" alt="Signature">
      </div>
      <div class="back-address">
        ${safe(state.examinerLabel)}<br>
        Validate: ${url}
      </div>
      <div class="back-footer">
        Certificate No: ${safe(state.certNo)} | ID: ${safe(state.idNo)} | Expiry: ${safe(state.expiryDate)}
      </div>
    </div>
  `;
  renderQrInto(document.getElementById("qrTargetBack"));
}

function renderUvGulf() {
  const photo = getPhotoSrc(), url = getValidUrl(), logo = getOrgLogo("uvgulf");
  els.frontCard.innerHTML = `
    ${expiredBadgeHtml()}
    <div class="uv-header">
      <div class="logo-area">
        <img src="${logo}" alt="UV Gulf Logo">
        <div class="uv-tac">${safe(state.certNo)}</div>
      </div>
      <div class="uv-title-right">CERTIFIED<br>${safe(state.roleLevel)}</div>
    </div>
    <div class="uv-main">
      <div class="uv-photo"><img src="${photo}" alt="Holder"></div>
      <div class="uv-details">
        NAME : ${safe(state.holderName)}<br>
        ID NO : ${safe(state.idNo)}<br>
        ISSUED : ${safe(state.issueDate)}<br>
        EXPIRY : ${safe(state.expiryDate)}<br>
        COMPANY : ${safe(state.companyName)}<br>
        PROJECT : ${safe(state.subtitleLocation)}
      </div>
      <div class="uv-qr" id="qrTargetFront"></div>
    </div>
    <div class="uv-divider">${safe(state.certNo)} &nbsp; ${safe(state.certNo)} &nbsp; ${safe(state.certNo)}</div>
    <div class="uv-contact">${safe(state.orgName)} | ${safe(state.qrValidText)} | ${url}</div>
    <div class="uv-lower">
      <div class="uv-train-row">
        <div>${safe(state.examinerLabel)}</div>
        <div style="text-align:right;">ENR NO<br><span class="enr-red">${safe(state.certNo)}</span></div>
      </div>
      <div class="uv-stamp-row">
        <div class="uv-stamp">${safe(state.orgName)}<br>INSPECTION • TESTING • TRAINING</div>
        <div class="uv-cat-col">
          <h3>LEVEL / CATEGORIES / OTHERS</h3>
          <div class="uv-cat-box">${safe(state.roleLevel)}</div>
        </div>
      </div>
    </div>
    <div class="uv-footer">
      This card is valid for the equipment as stated. Holder: ${safe(state.holderName)}. THIS IS NOT A SAUDI GOVERNMENT LICENSE ID.
    </div>
  `;
  renderQrInto(document.getElementById("qrTargetFront"));
}

function renderInspectify() {
  const photo = getPhotoSrc(), sig = getSigSrc(), url = getValidUrl(), logo = getOrgLogo("inspectify");
  els.frontCard.innerHTML = `
    ${expiredBadgeHtml()}
    <div class="insp-header">
      <div class="insp-logo"><img src="${logo}" alt="Inspectify Logo"></div>
      <h1>${safe(state.orgName)}</h1>
    </div>
    <div class="insp-top">
      <div class="insp-personal">
        Name: ${safe(state.holderName)}<br>
        Iqama / Passport / ID No.: ${safe(state.idNo)}<br>
        Employee No.: ${safe(state.certNo)}<br>
        Co. Name: ${safe(state.companyName)}
      </div>
      <div class="insp-photo"><img src="${photo}" alt="Holder"></div>
    </div>
    <div class="insp-cert">
      <div class="insp-qr" id="qrTargetFront"></div>
      <div class="insp-cert-info">
        <div class="flex-row"><span>Certificate No.:</span><span>${safe(state.certNo)}</span></div>
        <div class="date-row">
          <div>Date of Issue:<br><span class="red-date">${safe(state.issueDate)}</span></div>
          <div>Expiry Date:<br><span class="red-date">${safe(state.expiryDate)}</span></div>
        </div>
      </div>
      <div class="insp-examiner">
        <img class="sig-img" src="${sig}" alt="Signature"><br>
        ${safe(state.examinerLabel)}
      </div>
    </div>
    <div class="green-title">${safe(state.roleLevel)}</div>
    <div class="green-desc">
      The holder of this card has successfully completed the training session in ${safe(state.roleLevel)}
    </div>
  `;
  els.backCard.innerHTML = `
    ${expiredBadgeHtml()}
    <div class="validate-bar">${safe(state.qrValidText)} — Validate: ${url}</div>
    <div class="sub-company">${safe(state.orgName)}</div>
    <div class="contact-row">
      <div>${safe(state.subtitleLocation)}<br>ID: ${safe(state.idNo)} | Cert: ${safe(state.certNo)}</div>
    </div>
    <div class="disclaimer-box">
      <h3>Disclaimer</h3>
      <p>
        The holder of this card was examined in accordance with applicable standards
        and results were satisfactory at the time of examination. ${safe(state.orgName)}
        accepts no liability for any errors committed by the holder while attending duty.
      </p>
    </div>
  `;
  renderQrInto(document.getElementById("qrTargetFront"));
}

function renderAdvanced() {
  const photo = getPhotoSrc(), sig = getSigSrc(), url = getValidUrl();
  const logo = getOrgLogo("advanced"), leeaLogo = DEFAULT_LOGOS.leea;

  els.frontCard.innerHTML = `
    ${expiredBadgeHtml()}
    <div class="adv-header">
      <img src="${logo}" alt="Advanced Logo" style="height:48px;width:auto;object-fit:contain;">
      <div>
        <h1>${safe(state.orgName)}</h1>
        <p>${safe(state.subtitleLocation)}</p>
      </div>
      <div class="adv-right-badge">
        <img src="${leeaLogo}" alt="LEEA" style="height:42px;width:auto;object-fit:contain;">
      </div>
    </div>
    <div class="adv-personal">
      <div class="adv-personal-info">
        Name: ${safe(state.holderName)}<br>
        Iqama / Passport / ID No.: ${safe(state.idNo)}<br>
        Employee. No.: ${safe(state.certNo)}<br>
        Co. Name: ${safe(state.companyName)}
      </div>
      <div class="adv-photo"><img src="${photo}" alt="Holder"></div>
    </div>
    <div class="adv-cert">
      <div class="adv-qr" id="qrTargetFront"></div>
      <div class="adv-cert-info">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span>Certificate No.:</span><span>${safe(state.certNo)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <div>Date of Issue:<br><span style="color:#d90000;font-size:14.5px;font-weight:800;">${safe(state.issueDate)}</span></div>
          <div>Expiry Date:<br><span style="color:#d90000;font-size:14.5px;font-weight:800;">${safe(state.expiryDate)}</span></div>
        </div>
      </div>
      <div style="width:132px;text-align:center;font-size:12px;font-weight:700;">
        <img class="sig-img" src="${sig}" alt="Signature" style="max-height:34px;max-width:105px;"><br>
        ${safe(state.examinerLabel)}
      </div>
    </div>
    <div class="dark-title">${safe(state.roleLevel)}</div>
    <div class="dark-sub">
      The holder of this card has successfully passed the ${safe(state.roleLevel)} Test.
    </div>
  `;
  els.backCard.innerHTML = `
    ${expiredBadgeHtml()}
    <div class="adv-capacity">${safe(state.qrValidText)} | Certificate: ${safe(state.certNo)}</div>
    <div class="adv-validate">To Validate please visit ${url} or Scan QR Code</div>
    <div class="adv-footer">
      <div class="adv-footer-title">${safe(state.orgName)}</div>
      <div class="adv-contact">
        ${safe(state.subtitleLocation)}<br>
        Holder: ${safe(state.holderName)} | Company: ${safe(state.companyName)}<br>
        ${safe(state.examinerLabel)} | Expiry: ${safe(state.expiryDate)}
      </div>
    </div>
    <div class="adv-disclaimer">
      <h3>Disclaimer</h3>
      <p>
        We hereby declare that the holder of this card was examined in accordance with applicable
        standards and results were satisfactory at the time of examination. ${safe(state.orgName)} accepts
        no liability for any errors committed by the holder while attending categorized duty.
      </p>
    </div>
  `;
  renderQrInto(document.getElementById("qrTargetFront"));
}

function renderToveleeds() {
  const photo = getPhotoSrc(), sig = getSigSrc(), url = getValidUrl(), logo = getOrgLogo("toveleeds");
  els.frontCard.innerHTML = `
    ${expiredBadgeHtml()}
    <div class="tov-header">
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="${logo}" alt="TOVELEEDS Logo" style="height:38px;width:38px;object-fit:contain;background:#fff;padding:2px;border-radius:6px;">
        <div>
          <div class="tov-brand">${safe(state.orgName)}</div>
          <div class="tov-sub">${safe(state.subtitleLocation)}</div>
        </div>
      </div>
    </div>
    <div class="tov-body">
      <div class="tov-photo"><img src="${photo}" alt="Holder"></div>
      <div class="tov-details">
        <strong>NAME:</strong> ${safe(state.holderName)}<br>
        <strong>ID / IQAMA:</strong> ${safe(state.idNo)}<br>
        <strong>CERT / EMP NO:</strong> ${safe(state.certNo)}<br>
        <strong>COMPANY:</strong> ${safe(state.companyName)}<br>
        <strong>ISSUE:</strong> ${safe(state.issueDate)}<br>
        <strong>EXPIRY:</strong> ${safe(state.expiryDate)}
      </div>
      <div class="tov-qr" id="qrTargetFront"></div>
    </div>
    <div class="tov-role-banner">${safe(state.roleLevel)}</div>
    <div class="tov-sub-banner">${safe(state.qrValidText)} — Valid until ${safe(state.expiryDate)}</div>
  `;
  els.backCard.innerHTML = `
    ${expiredBadgeHtml()}
    <div class="tov-verify">
      <div style="flex:1;">
        <strong>Validation:</strong> ${url}<br>
        <strong>${safe(state.examinerLabel)}</strong><br>
        <strong>Certificate:</strong> ${safe(state.certNo)}
      </div>
      <div class="tov-qr" id="qrTargetBack"></div>
      <img class="sig-img" src="${sig}" alt="Signature" style="max-height:40px;max-width:115px;background:#fff;padding:3px;border-radius:4px;">
    </div>
    <div class="tov-footer">
      ${safe(state.orgName)} • ${safe(state.subtitleLocation)}<br>
      Verify authenticity via QR or official portal. This card remains property of the issuing organization.
    </div>
  `;
  renderQrInto(document.getElementById("qrTargetFront"));
  renderQrInto(document.getElementById("qrTargetBack"));
}

/* ================= MASTER RENDER ================= */
function renderAll() {
  const themeClass = "theme-" + state.template;
  els.frontCard.className = "id-card " + themeClass;
  els.backCard.className = "id-card " + themeClass;
  applySizeAndPage();

  switch (state.template) {
    case "tuvsud": renderTuvSud(); break;
    case "uvgulf": renderUvGulf(); break;
    case "inspectify": renderInspectify(); break;
    case "advanced": renderAdvanced(); break;
    case "toveleeds": renderToveleeds(); break;
    default: renderTuvSud();
  }
  const opt = els.templateSelect.options[els.templateSelect.selectedIndex];
  els.activeTemplateLabel.textContent = "Active: " + (opt ? opt.text : state.template);
  saveToLocalStorage();
}

/* ================= STORAGE & SYNC ================= */
function saveToLocalStorage() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}
function loadFromLocalStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    Object.assign(state, JSON.parse(raw));
    return true;
  } catch (e) { return false; }
}
function syncStateToInputs() {
  els.templateSelect.value = state.template;
  els.cardSizeSelect.value = state.cardSize;
  els.customWidth.value = state.customWidth;
  els.pdfPageSelect.value = state.pdfPage;
  els.fontSelect.value = state.fontFamily;
  els.orgName.value = state.orgName;
  els.subtitleLocation.value = state.subtitleLocation;
  els.holderName.value = state.holderName;
  els.idNo.value = state.idNo;
  els.certNo.value = state.certNo;
  els.companyName.value = state.companyName;
  els.roleLevel.value = state.roleLevel;
  els.examinerLabel.value = state.examinerLabel;
  els.validationUrl.value = state.validationUrl;
  els.qrValidText.value = state.qrValidText;
  els.issueDate.value = state.issueDate;
  els.expiryDate.value = state.expiryDate;
  els.customWidthWrap.style.display = state.cardSize === "custom" ? "block" : "none";
}
function syncInputsToState() {
  state.template = els.templateSelect.value;
  state.cardSize = els.cardSizeSelect.value;
  state.customWidth = Number(els.customWidth.value) || 680;
  state.pdfPage = els.pdfPageSelect.value;
  state.fontFamily = els.fontSelect.value;
  state.orgName = els.orgName.value;
  state.subtitleLocation = els.subtitleLocation.value;
  state.holderName = els.holderName.value;
  state.idNo = els.idNo.value;
  state.certNo = els.certNo.value;
  state.companyName = els.companyName.value;
  state.roleLevel = els.roleLevel.value;
  state.examinerLabel = els.examinerLabel.value;
  state.validationUrl = els.validationUrl.value;
  state.qrValidText = els.qrValidText.value;
  state.issueDate = els.issueDate.value;
  state.expiryDate = els.expiryDate.value;
  els.customWidthWrap.style.display = state.cardSize === "custom" ? "block" : "none";
  renderAll();
}

[
  "templateSelect", "cardSizeSelect", "customWidth", "pdfPageSelect", "fontSelect",
  "orgName", "subtitleLocation", "holderName", "idNo", "certNo",
  "companyName", "roleLevel", "examinerLabel", "validationUrl", "qrValidText"
].forEach((key) => {
  els[key].addEventListener("input", syncInputsToState);
  els[key].addEventListener("change", syncInputsToState);
});

/* ================= UPLOADS ================= */
function bindUpload(inputEl, stateKey) {
  inputEl.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      state[stateKey] = ev.target.result;
      renderAll();
    };
    reader.readAsDataURL(file);
  });
}
bindUpload(els.logoUpload, "logoDataUrl");
bindUpload(els.photoUpload, "photoDataUrl");
bindUpload(els.qrUpload, "qrDataUrl");
bindUpload(els.sigUpload, "signatureDataUrl");

/* ================= SIGNATURE PAD ================= */
const sigCanvas = els.sigPad;
const sigCtx = sigCanvas.getContext("2d");
let isDrawing = false;
let undoStack = [];

function resizeSigCanvas() {
  const rect = sigCanvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  sigCanvas.width = Math.max(200, Math.floor(rect.width * ratio));
  sigCanvas.height = Math.max(100, Math.floor(rect.height * ratio));
  sigCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
  sigCtx.lineWidth = 2.4;
  sigCtx.lineCap = "round";
  sigCtx.lineJoin = "round";
  sigCtx.strokeStyle = "#0f172a";
}
function pushUndoSnapshot() {
  undoStack.push(sigCtx.getImageData(0, 0, sigCanvas.width, sigCanvas.height));
  if (undoStack.length > 20) undoStack.shift();
}
function getPos(e) {
  const rect = sigCanvas.getBoundingClientRect();
  const cx = e.touches ? e.touches[0].clientX : e.clientX;
  const cy = e.touches ? e.touches[0].clientY : e.clientY;
  return { x: cx - rect.left, y: cy - rect.top };
}
function startDraw(e) {
  e.preventDefault(); pushUndoSnapshot(); isDrawing = true;
  const p = getPos(e); sigCtx.beginPath(); sigCtx.moveTo(p.x, p.y);
}
function draw(e) {
  if (!isDrawing) return; e.preventDefault();
  const p = getPos(e); sigCtx.lineTo(p.x, p.y); sigCtx.stroke();
}
function endDraw(e) {
  if (!isDrawing) return; e.preventDefault(); isDrawing = false;
  state.signatureDataUrl = sigCanvas.toDataURL("image/png"); renderAll();
}
sigCanvas.addEventListener("mousedown", startDraw);
sigCanvas.addEventListener("mousemove", draw);
window.addEventListener("mouseup", endDraw);
sigCanvas.addEventListener("touchstart", startDraw, { passive: false });
sigCanvas.addEventListener("touchmove", draw, { passive: false });
sigCanvas.addEventListener("touchend", endDraw, { passive: false });

els.undoSigBtn.addEventListener("click", () => {
  if (!undoStack.length) return;
  const prev = undoStack.pop();
  sigCtx.putImageData(prev, 0, 0);
  state.signatureDataUrl = sigCanvas.toDataURL("image/png");
  renderAll();
});
els.clearSigBtn.addEventListener("click", () => {
  pushUndoSnapshot();
  sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
  state.signatureDataUrl = "";
  els.sigUpload.value = "";
  renderAll();
});

/* ================= EXPORT / IMPORT ================= */
els.downloadQrBtn.addEventListener("click", () => {
  const qrContainer = document.getElementById("qrTargetFront") || document.getElementById("qrTargetBack");
  if (!qrContainer) return;
  const canvas = qrContainer.querySelector("canvas");
  const img = qrContainer.querySelector("img");
  let dataUrl = canvas ? canvas.toDataURL("image/png") : (img ? img.src : "");
  if (!dataUrl) { alert("QR not ready yet."); return; }
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = `qr-${safe(state.certNo, "card")}.png`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
});

els.printBtn.addEventListener("click", () => window.print());

els.saveJsonBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `id-card-${state.template}-${safe(state.holderName, "holder").replace(/\s+/g, "_")}.json`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

els.loadJsonInput.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      Object.assign(state, JSON.parse(ev.target.result));
      syncStateToInputs();
      renderAll();
    } catch (err) { alert("Invalid JSON file."); }
  };
  reader.readAsText(file);
});

els.resetBtn.addEventListener("click", () => {
  if (!confirm("Reset all fields to default?")) return;
  state = { ...defaultState };
  const d = computeAutoDates();
  state.issueDate = d.issue; state.expiryDate = d.expiry;
  localStorage.removeItem(STORAGE_KEY);
  syncStateToInputs();
  renderAll();
});

els.zoomSlider.addEventListener("input", () => {
  const scale = Number(els.zoomSlider.value) / 100;
  els.zoomLabel.textContent = `${els.zoomSlider.value}%`;
  els.cardPairContainer.style.transform = `scale(${scale})`;
});

window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
    e.preventDefault(); window.print();
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
    e.preventDefault(); els.saveJsonBtn.click();
  }
});

/* ================= INIT ================= */
window.addEventListener("DOMContentLoaded", () => {
  const d = computeAutoDates();
  state.issueDate = d.issue;
  state.expiryDate = d.expiry;
  const restored = loadFromLocalStorage();
  if (restored) {
    if (!state.issueDate) state.issueDate = d.issue;
    if (!state.expiryDate) state.expiryDate = d.expiry;
  }
  syncStateToInputs();
  resizeSigCanvas();
  renderAll();
});
