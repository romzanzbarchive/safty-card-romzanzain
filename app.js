function switchView(mode) {
  document.body.classList.toggle('view-edit', mode === 'edit');
  document.body.classList.toggle('view-preview', mode === 'preview');
  document.getElementById('tabEdit').classList.toggle('active', mode === 'edit');
  document.getElementById('tabPreview').classList.toggle('active', mode === 'preview');
}

document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  const cardStage = $('cardStage');
  const tabs = document.querySelectorAll('.card-tabs button');

  let activeCard = '1';
  let photoData = null, qrData = null, sigData = null;

  const defaults = {
    '1': {
      holder: 'MD KAZI SHAHIDUL ISLAM SUMON', id: '2554189635',
      emp: 'N/A', company: 'Al Farhan', role: 'Mobile Crane Operator',
      pass1: 'The holder of this card has successfully passed the Mobile Crane',
      pass2: 'Operator Test.', extra: 'Capacity: 55/110 Ton.',
      cert: 'NM2416060', issue: '12/09/2024', expiry: '11/09/2025',
      examiner: 'Engr. Sana Ullah', url: 'https://advanced-saudi.com/certificates/'
    },
    '2': {
      holder: 'MUHAMMAD IRSHAD ZARIN', id: '', emp: '',
      company: 'HOPEWAY COMPANY', role: 'MANLIFT/SCISSOR LIFT OPERATOR',
      pass1: 'TRAINED BY : REEZAM HUSSAIN',
      pass2: 'APPROVED BY : SAYED RAFIK ABDULLAH',
      extra: 'PROJECT : OXAGON (NEOM)', cert: 'GAT04608',
      issue: '02-JUL-2024', expiry: '01-JUL-2025',
      examiner: 'TAC13052', url: 'https://www.uvgulf.com'
    },
    '3': {
      holder: 'MUHAMMAD HARIS', id: '2605509526', emp: 'NA',
      company: 'PRIVATE', role: 'RIGGER LEVEL II',
      pass1: 'The holder of this card has successfully completed the training',
      pass2: 'session in RIGGER LEVEL II', extra: '', cert: '1751347794',
      issue: '01-07-2025', expiry: '30-06-2026',
      examiner: 'Engr. Ziad', url: 'https://inspectify-sa.com/validation/'
    }
  };

  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
  }

  /* Generate QR as SVG Data URL */
  function generateQR(text) {
    return new Promise(resolve => {
      const temp = document.createElement('div');
      temp.style.display = 'none';
      document.body.appendChild(temp);

      if (!window.QRCode) {
        document.body.removeChild(temp);
        resolve(null);
        return;
      }

      new QRCode(temp, {
        text: text || 'https://example.com',
        width: 180,
        height: 180,
        correctLevel: QRCode.CorrectLevel.M
      });

      setTimeout(() => {
        const canvas = temp.querySelector('canvas');
        const img = temp.querySelector('img');
        let url = null;
        if (canvas) url = canvas.toDataURL('image/png');
        else if (img && img.src) url = img.src;
        document.body.removeChild(temp);
        resolve(url);
      }, 250);
    });
  }

  async function renderCard() {
    const h = $('holderName').value, id = $('idNo').value;
    const emp = $('empNo').value, comp = $('companyName').value;
    const role = $('roleLevel').value, p1 = $('passLine1').value;
    const p2 = $('passLine2').value, extra = $('extraInfo').value;
    const cert = $('certNo').value, issue = $('issueDate').value;
    const exp = $('expiryDate').value, exm = $('examinerName').value;
    const url = $('validationUrl').value;

    /* QR logic */
    let qrRender = '';
    if (qrData) {
      qrRender = `<image href="${qrData}" x="18" y="322" width="96" height="96"/>`;
    } else {
      const qrUrl = await generateQR(url);
      if (qrUrl) {
        qrRender = `<image href="${qrUrl}" x="18" y="322" width="96" height="96"/>`;
      } else {
        qrRender = `<rect x="18" y="322" width="96" height="96" fill="#f1f5f9" stroke="#94a3b8"/><text x="66" y="375" font-size="12" text-anchor="middle" fill="#64748b">QR</text>`;
      }
    }

    const photoImg = photoData
      ? `<image href="${photoData}" x="582" y="112" width="166" height="184" preserveAspectRatio="xMidYMid slice"/>`
      : `<g><rect x="582" y="112" width="166" height="184" fill="#d9e4e8"/><ellipse cx="665" cy="190" rx="40" ry="47" fill="#d8b094"/><path d="M625,174 Q665,128 705,174 Q692,146 665,143 Q638,146 625,174Z" fill="#201c1a"/><path d="M635,206 Q665,248 695,206 Q690,234 665,238 Q640,234 635,206Z" fill="#201c1a" opacity="0.88"/><rect x="598" y="242" width="134" height="54" rx="28" fill="#c2d89c"/></g>`;

    const sigRender = sigData
      ? `<image href="${sigData}" x="510" y="348" width="150" height="50" preserveAspectRatio="xMidYMid meet"/>`
      : `<text x="585" y="388" fill="#1a239e" font-family="Brush Script MT, cursive" font-size="40" text-anchor="middle" transform="rotate(-7 585 388)">Sana Ullah</text>`;

    let svg = '';
    if (activeCard === '1') {
      svg = `<svg class="card-svg" viewBox="0 0 760 1010" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif">
        <rect x="1" y="1" width="758" height="1008" rx="16" fill="#fff"/>
        <polygon points="28,72 62,26 74,42 48,72" fill="#1aa3e0"/><polygon points="56,72 74,42 86,58 78,72" fill="#1aa3e0"/>
        <text x="56" y="90" fill="#1aa3e0" font-size="18" font-weight="500" text-anchor="middle">Advanced</text>
        <text x="380" y="46" fill="#0b2a75" font-size="40" font-weight="800" text-anchor="middle">Advanced Inspection</text>
        <text x="380" y="68" fill="#000" font-size="19" font-weight="800" text-anchor="middle">Dammam - Kingdom of Saudi Arabia</text>
        <rect x="664" y="10" width="84" height="86" fill="#0c377f"/>
        <text x="706" y="86" fill="#fff" font-size="25" font-weight="900" text-anchor="middle">LEEA</text>
        <line x1="2" y1="102" x2="758" y2="102" stroke="#17357e" stroke-width="2.5"/>

        <text x="18" y="132" fill="#000" font-size="20" font-weight="800">Name: ${h}</text>
        <text x="18" y="176" fill="#000" font-size="20" font-weight="800">Iqama / Passport / ID No.:${id}</text>
        <text x="18" y="220" fill="#000" font-size="20" font-weight="800">Employee. No.: ${emp}</text>
        <text x="18" y="264" fill="#000" font-size="20" font-weight="800">Co. Name: ${comp}</text>
        ${photoImg}
        <line x1="2" y1="304" x2="758" y2="304" stroke="#17357e" stroke-width="3"/>

        ${qrRender}
        <text x="130" y="346" fill="#000" font-size="19" font-weight="800">Certificate No.:</text>
        <text x="316" y="346" fill="#000" font-size="19" font-weight="800">${cert}</text>
        <text x="130" y="380" fill="#000" font-size="19" font-weight="800">Date of Issue:</text>
        <text x="316" y="380" fill="#b50000" font-size="19" font-weight="800">${issue}</text>
        <text x="130" y="414" fill="#000" font-size="19" font-weight="800">Expiry Date:</text>
        <text x="316" y="414" fill="#b50000" font-size="19" font-weight="800">${exp}</text>
        <text x="555" y="338" fill="#000" font-size="19" font-weight="800">Examiner:</text>
        ${sigRender}
        <text x="585" y="420" fill="#000" font-size="18.5" font-weight="800" text-anchor="middle">${exm}</text>
        <line x1="2" y1="434" x2="758" y2="434" stroke="#0b2a75" stroke-width="3"/>

        <path d="M2,434 L758,434 L758,478 Q758,492 744,492 L16,492 Q2,492 2,478 Z" fill="#050b4f"/>
        <text x="380" y="478" fill="#fff" font-size="32" font-weight="800" text-anchor="middle">${role}</text>

        <rect x="2" y="502" width="756" height="82" rx="14" fill="#050b4f"/>
        <text x="380" y="538" fill="#fff" font-size="21" font-weight="800" text-anchor="middle">${p1}</text>
        <text x="380" y="566" fill="#fff" font-size="21" font-weight="800" text-anchor="middle">${p2}</text>

        <text x="380" y="622" fill="#000" font-size="19.5" font-weight="500" text-anchor="middle">${extra}</text>
        <text x="380" y="658" fill="#c80000" font-size="16" font-weight="800" text-anchor="middle">To Validate please visit ${url} or Scan QR Code</text>
        <line x1="2" y1="674" x2="758" y2="674" stroke="#17357e" stroke-width="3"/>

        <text x="380" y="702" fill="#0b2a75" font-size="29" font-weight="800" text-anchor="middle">Advanced Inspection</text>
        <text x="380" y="724" fill="#000" font-size="16" font-weight="500" text-anchor="middle">P.O.Box 9937, Dammam - 32241-KSA</text>
        <text x="380" y="744" fill="#000" font-size="16" font-weight="500" text-anchor="middle">Tel.: 013 - 8327055 / 8326461, Fax: 8320838</text>
        <text x="380" y="764" fill="#000" font-size="16" font-weight="500" text-anchor="middle">E-mail : info@advanced-saudi.com</text>
        <text x="380" y="784" fill="#000" font-size="16" font-weight="500" text-anchor="middle">www.advanced-saudi.com</text>
        <line x1="2" y1="796" x2="758" y2="796" stroke="#17357e" stroke-width="2"/>

        <text x="380" y="822" fill="#c80000" font-size="20" font-weight="800" text-anchor="middle" text-decoration="underline">Disclaimer</text>
        <text x="380" y="844" fill="#000" font-size="13.5" font-weight="700" text-anchor="middle">We hereby declare that the holder of this card was examined in accordance with applicable</text>
        <text x="380" y="862" fill="#000" font-size="13.5" font-weight="700" text-anchor="middle">standards and that results were satisfactory at the time of examination. Advanced Company accepts</text>
        <text x="380" y="880" fill="#000" font-size="13.5" font-weight="700" text-anchor="middle">no liability for any errors committed by the holder of this card while attending the categorized duty.</text>
      </svg>`;
    } else if (activeCard === '2') {
      svg = `<svg class="card-svg" viewBox="0 0 760 1010" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif">
        <defs><linearGradient id="uvBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f4f9fd"/><stop offset="100%" stop-color="#e6f2fa"/></linearGradient></defs>
        <rect x="1" y="1" width="758" height="1008" rx="16" fill="url(#uvBg)"/>
        <text x="90" y="86" fill="#0d5b9e" font-size="30" font-weight="900">UV</text>
        <text x="140" y="86" fill="#1aa3e0" font-size="30" font-weight="500">GULF</text>
        <text x="92" y="126" fill="#d40000" font-size="18" font-weight="900">${exm}</text>
        <text x="744" y="64" fill="#111" font-size="22" font-weight="900" text-anchor="end">CERTIFIED</text>
        <text x="744" y="90" fill="#111" font-size="22" font-weight="900" text-anchor="end">${role}</text>
        <text x="206" y="192" fill="#000" font-size="18" font-weight="800">NAME : ${h}</text>
        <text x="206" y="220" fill="#000" font-size="18" font-weight="800">ID NO : ${id}</text>
        <text x="206" y="248" fill="#000" font-size="18" font-weight="800">ISSUED : ${issue}</text>
        <text x="206" y="276" fill="#000" font-size="18" font-weight="800">EXPIRY : ${exp}</text>
        <text x="206" y="304" fill="#000" font-size="18" font-weight="800">COMPANY : ${comp}</text>
        <text x="206" y="332" fill="#000" font-size="18" font-weight="800">${extra}</text>
        <path d="M2,780 L758,780 L758,990 Q758,1008 740,1008 L20,1008 Q2,1008 2,990 Z" fill="#0d4a7c"/>
        <text x="380" y="914" fill="#fff" font-size="15" font-weight="900" text-anchor="middle">THIS IS NOT A SAUDI GOVERNMENT LICENSE ID.</text>
      </svg>`;
    } else {
      svg = `<svg class="card-svg" viewBox="0 0 760 1010" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif">
        <rect x="1" y="1" width="758" height="1008" rx="16" fill="#fff"/>
        <text x="94" y="54" fill="#162b4d" font-size="34" font-weight="800">Inspectify &amp; Engineering Services</text>
        <text x="18" y="122" fill="#000" font-size="20" font-weight="800">Name: ${h}</text>
        <text x="18" y="166" fill="#000" font-size="20" font-weight="800">Iqama / Passport / ID No.: ${id}</text>
        <text x="18" y="210" fill="#000" font-size="20" font-weight="800">Employee No.: ${emp}</text>
        <text x="18" y="254" fill="#000" font-size="20" font-weight="800">Co. Name: ${comp}</text>
        <path d="M2,416 L758,416 L758,464 Q758,478 744,478 L16,478 Q2,478 2,464 Z" fill="#6bc4ae"/>
        <text x="380" y="464" fill="#fff" font-size="32" font-weight="800" text-anchor="middle">${role}</text>
        <text x="380" y="602" fill="#b50000" font-size="16" font-weight="800" text-anchor="middle">To validate, scan the QR Code or visit ${url}</text>
        <text x="380" y="848" fill="#111" font-size="15" font-weight="800" text-anchor="middle">The holder of this card was examined in accordance with applicable standards</text>
      </svg>`;
    }
    cardStage.innerHTML = svg;
  }

  /* Input bindings */
  ['holderName','idNo','empNo','companyName','roleLevel','passLine1','passLine2','extraInfo','certNo','issueDate','expiryDate','examinerName','validationUrl']
    .forEach(id => $(id).addEventListener('input', renderCard));

  /* Tab switching */
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeCard = tab.dataset.card;
      const d = defaults[activeCard];
      const map = {holder:'holderName', id:'idNo', emp:'empNo', company:'companyName', role:'roleLevel', pass1:'passLine1', pass2:'passLine2', extra:'extraInfo', cert:'certNo', issue:'issueDate', expiry:'expiryDate', examiner:'examinerName', url:'validationUrl'};
      Object.keys(d).forEach(k => { if ($(map[k])) $(map[k]).value = d[k]; });
      $('activeTemplateLabel').textContent = `Active: ${tab.textContent}`;
      renderCard();
    });
  });

  /* File Uploads */
  function bindUpload(inputId, cb) {
    $(inputId).addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = ev => { cb(ev.target.result); renderCard(); toast('Image uploaded ✅'); };
      r.readAsDataURL(f);
    });
  }
  bindUpload('photoUpload', v => photoData = v);
  bindUpload('qrUpload', v => qrData = v);

  /* Signature Pad */
  const canvas = $('sigPad');
  const ctx = canvas.getContext('2d');
  const placeholder = $('sigPlaceholder');
  let drawing = false;
  let strokes = [];

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width || 300;
    canvas.height = 130;
    redraw();
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  }
  function startDraw(e) {
    e.preventDefault(); drawing = true;
    placeholder.classList.add('hide');
    strokes.push([getPos(e)]); redraw();
  }
  function moveDraw(e) {
    if (!drawing) return;
    e.preventDefault();
    strokes[strokes.length - 1].push(getPos(e));
    redraw();
  }
  function endDraw() { drawing = false; }

  function redraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.strokeStyle = '#1a239e';
    strokes.forEach(pts => {
      if (!pts.length) return;
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      pts.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.stroke();
    });
  }

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', moveDraw);
  window.addEventListener('mouseup', endDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', moveDraw, { passive: false });
  canvas.addEventListener('touchend', endDraw);

  $('undoSig').addEventListener('click', () => {
    strokes.pop(); redraw();
    if (strokes.length === 0) placeholder.classList.remove('hide');
  });
  $('clearSig').addEventListener('click', () => {
    strokes = []; redraw(); placeholder.classList.remove('hide');
    sigData = null; renderCard();
  });
  $('saveSig').addEventListener('click', () => {
    if (strokes.length === 0) { toast('Draw a signature first'); return; }
    const temp = document.createElement('canvas');
    temp.width = canvas.width; temp.height = canvas.height;
    const tctx = temp.getContext('2d');
    tctx.lineWidth = 2.5; tctx.lineCap = 'round'; tctx.strokeStyle = '#1a239e';
    strokes.forEach(pts => {
      tctx.beginPath(); tctx.moveTo(pts[0].x, pts[0].y);
      pts.forEach(p => tctx.lineTo(p.x, p.y));
      tctx.stroke();
    });
    sigData = temp.toDataURL('image/png');
    renderCard(); toast('Signature applied ✅');
  });

  /* Print */
  $('printBtn').addEventListener('click', () => window.print());

  /* DOWNLOAD SVG (with embedded images) */
  $('downloadSvgBtn').addEventListener('click', () => {
    const svgEl = cardStage.querySelector('svg');
    if (!svgEl) { toast('Card not found'); return; }

    const svgClone = svgEl.cloneNode(true);
    // convert any canvas inside to image
    svgClone.querySelectorAll('canvas').forEach(c => {
      const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
      img.setAttribute('href', c.toDataURL('image/png'));
      const r = c.getBoundingClientRect();
      img.setAttribute('x', c.getAttribute('x') || 0);
      img.setAttribute('y', c.getAttribute('y') || 0);
      img.setAttribute('width', r.width);
      img.setAttribute('height', r.height);
      c.replaceWith(img);
    });

    const serializer = new XMLSerializer();
    const svgStr = '<?xml version="1.0" standalone="no"?>\n' + serializer.serializeToString(svgClone);
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `id-card-${activeCard}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('SVG Downloaded ✅');
  });

  /* Reset */
  $('resetBtn').addEventListener('click', () => {
    photoData = qrData = sigData = null;
    strokes = []; redraw(); placeholder.classList.remove('hide');
    const d = defaults[activeCard];
    const map = {holder:'holderName', id:'idNo', emp:'empNo', company:'companyName', role:'roleLevel', pass1:'passLine1', pass2:'passLine2', extra:'extraInfo', cert:'certNo', issue:'issueDate', expiry:'expiryDate', examiner:'examinerName', url:'validationUrl'};
    Object.keys(d).forEach(k => { if ($(map[k])) $(map[k]).value = d[k]; });
    renderCard(); toast('Reset done');
  });

  renderCard();
});
