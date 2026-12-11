/**
 * HAMRO WADA 5 — Smart Ward PWA (Vanilla JS)
 * Nilkantha Municipality, Ward No. 5, Dhading [DEMO PROTOTYPE]
 */

const WARD_DATA = {
  lang: "ne",
  i18n: {
    ne: {
      demo_banner: "नमुना स्मार्ट वडा PWA — आधिकारिक सरकारी प्रणाली होइन। सबै विवरण उदाहरण मात्र हुन्।",
      install_btn: "📲 एप इन्स्टल गर्नुहोस्",
      admin_btn: "⚙️ Admin Demo",
      app_name: "Hamro Wada 5",
      ward_loc: "नीलकण्ठ नगरपालिका, वडा नं. ५, धादिङ • Smart Ward App [DEMO]",
      nav_home: "🏠 ड्यासबोर्ड",
      nav_complaints: "📢 गुनासो रिपोर्ट",
      nav_budget: "💰 बजेट र योजना",
      nav_services: "📝 वडा सेवा र टोकन",
      nav_emergency: "🚨 आपत्कालीन मद्दत",
      nav_agri: "🌾 कृषि, रोजगार र बजार",
      nav_polls: "🗳️ जनमत र सर्वेक्षण",
      nav_wow: "🏆 Live Map & Before/After",
      hero_tag: "वडाको काम अब मेरो मोबाइलमै! • DEMO",
      slogan_main: "“हाम्रो वडा, हाम्रो विकास।”",
      slogan_sub: "सूचना, सेवा, पारदर्शिता र जनसहभागिता।",
      office_hrs_lbl: "कार्यालय समय [DEMO]",
      office_hrs_val: "आइत–बिही १०–५ | शुक्र १०–३",
      weather_lbl: "मौसम / विपद् अलर्ट [DEMO]",
      weather_val: "सफा मौसम • सामान्य अवस्था",
      quick_grid_title: "मुख्य सुविधाहरू (एक क्लिकमा)",
      tile_complaint: "गुनासो रिपोर्टिङ",
      tile_complaint_sub: "सडक, पानी, बिजुली वा फोहोर",
      tile_services: "सेवा र डिजिटल टोकन",
      tile_services_sub: "कागजात सूची, फारम र समय",
      tile_budget: "बजेट र योजना प्रगति",
      tile_budget_sub: "खर्च विवरण र चालु काम [DEMO]",
      tile_emergency: "आपत्कालीन सम्पर्क",
      tile_emergency_sub: "एम्बुलेन्स, प्रहरी, दमकल र रक्तदाता",
      notices_heading: "ताजा सूचना, समाचार र कार्यक्रम [DEMO]",
      contacts_heading: "वडा नेतृत्व र सम्पर्क [DEMO PLACEHOLDERS]",
      ai_fab: "AI वडा सहायक"
    },
    en: {
      demo_banner: "Smart Ward PWA Prototype — Not an official government portal. All data is DEMO.",
      install_btn: "📲 Install App",
      admin_btn: "⚙️ Admin Demo",
      app_name: "Hamro Wada 5",
      ward_loc: "Nilkantha Municipality, Ward 5, Dhading • Smart Ward App [DEMO]",
      nav_home: "🏠 Dashboard",
      nav_complaints: "📢 Complaints",
      nav_budget: "💰 Budget & Works",
      nav_services: "📝 Services & Token",
      nav_emergency: "🚨 Emergency",
      nav_agri: "🌾 Agri & Market",
      nav_polls: "🗳️ Polls",
      nav_wow: "🏆 Live Map & B/A",
      hero_tag: "Ward Services in Your Mobile! • DEMO",
      slogan_main: "“Our Ward, Our Development.”",
      slogan_sub: "Information, Service, Transparency & Public Participation.",
      office_hrs_lbl: "Office Hours [DEMO]",
      office_hrs_val: "Sun–Thu 10–5 | Fri 10–3",
      weather_lbl: "Weather / Alert [DEMO]",
      weather_val: "Clear Sky • Normal Advisory",
      quick_grid_title: "Quick Actions (One Tap)",
      tile_complaint: "Report Issue",
      tile_complaint_sub: "Road, water, power, or waste",
      tile_services: "Services & Token",
      tile_services_sub: "Docs, forms & visit slot",
      tile_budget: "Budget & Progress",
      tile_budget_sub: "Spending & works [DEMO]",
      tile_emergency: "Emergency Help",
      tile_emergency_sub: "Ambulance, police & donors",
      notices_heading: "Latest Notices & Events [DEMO]",
      contacts_heading: "Ward Officials & Contacts [DEMO]",
      ai_fab: "Ward Assistant"
    }
  },
  notices: [
    { id: "n1", title: "[DEMO] आजको कार्यक्रम: टोल विकास तथा सरसफाइ समन्वय बैठक", date: "आज (DEMO)" },
    { id: "n2", title: "[DEMO] सामाजिक सुरक्षा लाभग्राही विवरण अद्यावधिक सूचना", date: "२ दिनअघि (DEMO)" },
    { id: "n3", title: "[DEMO] किसानका लागि उन्नत बीउबिजन तथा तालिम जानकारी", date: "५ दिनअघि (DEMO)" }
  ],
  officials: [
    { name: "श्री [नमुना वडा अध्यक्ष]", role: "वडा अध्यक्ष [DEMO]", phone: "९८XXXXXXXX [DEMO]" },
    { name: "श्री [नमुना वडा सचिव]", role: "वडा सचिव [DEMO]", phone: "९८XXXXXXXX [DEMO]" },
    { name: "वडा कार्यालय डेस्क [DEMO]", role: "नागरिक सहायता [DEMO]", phone: "०१०-५२XXXX [DEMO]" }
  ],
  projects: [
    { name: "[DEMO] मुख्य ग्रामीण सडक स्तरोन्नति तथा नाली", budget: "रु. ४५,००,०००", spent: "रु. ३१,५०,०००", progress: 70, status: "चालु" },
    { name: "[DEMO] खानेपानी ट्याङ्की तथा वितरण पाइपलाइन", budget: "रु. ३५,००,०००", spent: "रु. ३५,००,०००", progress: 100, status: "सम्पन्न" },
    { name: "[DEMO] सामुदायिक भवन तथा स्वास्थ्य चौकी मर्मत", budget: "रु. ४०,००,०००", spent: "रु. २४,००,०००", progress: 60, status: "चालु" }
  ],
  servicesGuide: [
    { title: "जन्म, मृत्यु र विवाह दर्ता [DEMO]", info: "नागरिकता प्रतिलिपि, स्वास्थ्य संस्थाको प्रमाण/खोप कार्ड वा विवाह प्रमाण र निवेदन। कार्यालय समय: १०–५। शुल्क: नियमानुसार (DEMO)।" },
    { title: "बसाइँसराइ दर्ता प्रक्रिया [DEMO]", info: "बसाइँसराइ प्रमाणपत्र, परिवारको नागरिकता प्रतिलिपि र घरजग्गा/भाडा सम्झौताको कागजात आवश्यक (DEMO)।" },
    { title: "नागरिकता सिफारिस प्रक्रिया [DEMO]", info: "जन्म दर्ता, बुबा/आमाको नागरिकता प्रतिलिपि र सनाखत विवरण सहित वडामा निवेदन (DEMO)।" },
    { title: "नाता प्रमाणित सिफारिस [DEMO]", info: "निवेदकको नागरिकता, सम्बन्धित नातेदारको नागरिकता/जन्म दर्ता र घरजग्गा प्रमाणको प्रतिलिपि (DEMO)।" }
  ],
  sampleForms: [
    "सामान्य सिफारिस निवेदन नमुना [DEMO]",
    "बसाइँसराइ सूचना निवेदन नमुना [DEMO]",
    "नाता प्रमाणित निवेदन नमुना [DEMO]"
  ],
  bloodDonors: [
    { name: "रक्तदाता नमुना A+ [DEMO]", group: "A+", contact: "सहमतिपछि उपलब्ध (DEMO)" },
    { name: "रक्तदाता नमुना O+ [DEMO]", group: "O+", contact: "सहमतिपछि उपलब्ध (DEMO)" },
    { name: "रक्तदाता नमुना B+ [DEMO]", group: "B+", contact: "सहमतिपछि उपलब्ध (DEMO)" }
  ],
  localMarket: [
    { item: "ताजा मौसमी तरकारी (किसान समूह नमुना [DEMO])", price: "नमुना दर: रु. ४०–८०/केजी", seller: "वडा नं. ५ कृषक समूह [DEMO]" },
    { item: "स्थानीय मह तथा अर्गानिक उत्पादन [DEMO]", price: "नमुना दर: रु. ९००/केजी", seller: "स्थानीय उद्यमी [DEMO]" },
    { item: "प्लम्बिङ तथा इलेक्ट्रिकल प्राविधिक सेवा [DEMO]", price: "परामर्श अनुसार [DEMO]", seller: "सीपयुक्त युवा समूह [DEMO]" }
  ],
  mapPins: [
    { id: "p1", x: "32%", y: "58%", icon: "🚧", label: "सडक खाल्डो [DEMO]", detail: "बस्ती मार्ग नजिक सडक मर्मत आवश्यक (नमुना पिन - DEMO)।" },
    { id: "p2", x: "62%", y: "44%", icon: "💧", label: "खानेपानी [DEMO]", detail: "माथिल्लो धारा पाइपलाइन दबाब कम भएको रिपोर्ट (नमुना पिन - DEMO)।" },
    { id: "p3", x: "76%", y: "72%", icon: "💡", label: "बत्ती [DEMO]", detail: "चोकको स्ट्रिट लाइट मर्मत गर्नुपर्ने (नमुना पिन - DEMO)।" }
  ],
  beforeAfter: {
    before: {
      bg: "linear-gradient(135deg, #5D4037, #8D6E63)",
      badge: "अगाडि (BEFORE) • [DEMO]",
      title: "सडक स्तरोन्नति हुनुअघिको अवस्था",
      desc: "वर्षायाममा हिलो र खाल्डाखुल्डीले आवतजावतमा कठिनाइ हुने नमुना दृश्य।"
    },
    after: {
      bg: "linear-gradient(135deg, #0F3D8A, #1E64D8)",
      badge: "पछि (AFTER) • [DEMO]",
      title: "ग्राभेल र नाली निर्माणपछिको अवस्था",
      desc: "नाली व्यवस्थापन र स्तरोन्नतिपछि सहज आवतजावत भएको नमुना दृश्य।"
    }
  }
};

function loadLS(key, fallback) {
  try {
    const d = localStorage.getItem(key);
    return d ? JSON.parse(d) : fallback;
  } catch (_) {
    return fallback;
  }
}
function saveLS(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (_) {}
}

let noticesList = loadLS("ww5_notices", WARD_DATA.notices);
let complaintsList = loadLS("ww5_complaints", [
  {
    ticket: "W5-101",
    name: "नागरिक नमुना [DEMO]",
    type: "खानेपानी समस्या (Water Supply)",
    location: "टोल नं. ३ [DEMO]",
    desc: "खानेपानी धारामा नियमित पानी नआएको नमुना गुनासो।",
    status: "प्रक्रियामा",
    photo: ""
  }
]);
let pollVotes = loadLS("ww5_polls", {
  "सडक तथा यातायात": 18,
  "खानेपानी तथा सिँचाइ": 24,
  "शिक्षा तथा स्वास्थ्य": 15,
  "कृषि तथा रोजगार": 12
});

let uploadedPhotoData = "";
let deferredPrompt = null;

document.addEventListener("DOMContentLoaded", () => {
  setupNav();
  setupInstallPWA();
  setupLang();
  setupComplaints();
  setupTokenSystem();
  setupPolls();
  setupMapAndBeforeAfter();
  setupAssistant();
  setupAdminModal();
  renderAll();
});

function setupNav() {
  const ham = document.getElementById("hamburgerBtn");
  const nav = document.getElementById("appNav");
  ham.addEventListener("click", () => nav.classList.toggle("open"));

  document.querySelectorAll(".nav-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      navigateTo(btn.getAttribute("data-view"));
      nav.classList.remove("open");
    });
  });
}

window.navigateTo = function(viewId) {
  document.querySelectorAll(".view-panel").forEach(p => p.classList.add("hidden"));
  const target = document.getElementById(`view-${viewId}`);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".nav-pill").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-view") === viewId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
};

function setupInstallPWA() {
  const btn = document.getElementById("installAppBtn");
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });

  btn.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
    } else {
      alert("Android Chrome मा: माथिको मेनु (⋮) थिचेर 'Add to Home screen' वा 'Install app' छान्नुहोस्।");
    }
  });
}

function setupLang() {
  const btn = document.getElementById("langSwitchBtn");
  btn.addEventListener("click", () => {
    WARD_DATA.lang = WARD_DATA.lang === "ne" ? "en" : "ne";
    btn.textContent = WARD_DATA.lang === "ne" ? "English" : "नेपाली";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (WARD_DATA.i18n[WARD_DATA.lang][k]) {
        el.textContent = WARD_DATA.i18n[WARD_DATA.lang][k];
      }
    });
  });
}

function renderAll() {
  document.getElementById("homeNoticesContainer").innerHTML = noticesList.map(n => `
    <div class="list-row">
      <strong>${n.title}</strong>
      <div class="muted-text">${n.date}</div>
    </div>
  `).join("");

  document.getElementById("homeOfficialsContainer").innerHTML = WARD_DATA.officials.map(o => `
    <div class="list-row">
      <strong>${o.name}</strong> — <span class="badge-blue">${o.role}</span>
      <div class="muted-text">📞 ${o.phone}</div>
    </div>
  `).join("");

  document.getElementById("projectBudgetList").innerHTML = WARD_DATA.projects.map(p => `
    <div class="list-row">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
        <strong>${p.name}</strong>
        <span class="badge-blue">${p.status} • ${p.progress}%</span>
      </div>
      <div class="muted-text mt-12">बजेट: ${p.budget} | खर्च: ${p.spent}</div>
      <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${p.progress}%"></div></div>
    </div>
  `).join("");

  document.getElementById("servicesGuideList").innerHTML = WARD_DATA.servicesGuide.map(s => `
    <div class="list-row">
      <strong>${s.title}</strong>
      <p class="muted-text">${s.info}</p>
    </div>
  `).join("");

  document.getElementById("sampleFormsList").innerHTML = WARD_DATA.sampleForms.map(f => `
    <div class="list-row" style="display:flex;justify-content:space-between;align-items:center;">
      <span>📄 ${f}</span>
      <button class="btn-small" onclick="downloadSampleTemplate('${f}')">डाउनलोड</button>
    </div>
  `).join("");

  document.getElementById("bloodDonorsList").innerHTML = WARD_DATA.bloodDonors.map(d => `
    <div class="list-row">
      <strong>${d.name}</strong> <span class="badge-gold">रक्त समूह: ${d.group}</span>
      <div class="muted-text">${d.contact}</div>
    </div>
  `).join("");

  document.getElementById("localMarketList").innerHTML = WARD_DATA.localMarket.map(m => `
    <div class="list-row">
      <strong>${m.item}</strong>
      <div class="muted-text">${m.price} — ${m.seller}</div>
    </div>
  `).join("");

  renderComplaints(document.getElementById("trackSearchInput").value || "");
  renderPolls();
}

function setupComplaints() {
  const photoInput = document.getElementById("compPhotoInput");
  const preview = document.getElementById("compPhotoPreview");

  photoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      uploadedPhotoData = reader.result;
      preview.innerHTML = `<img src="${uploadedPhotoData}" alt="Preview" />`;
      preview.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("complaintReportForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const ticket = "W5-" + Math.floor(200 + Math.random() * 800);
    complaintsList.unshift({
      ticket,
      name: document.getElementById("compName").value.trim(),
      type: document.getElementById("compType").value,
      location: document.getElementById("compLocation").value.trim(),
      desc: document.getElementById("compDesc").value.trim(),
      status: "दर्ता",
      photo: uploadedPhotoData
    });
    saveLS("ww5_complaints", complaintsList);
    e.target.reset();
    uploadedPhotoData = "";
    preview.classList.add("hidden");
    renderComplaints();
    renderAdminComplaints();
    alert(`गुनासो दर्ता भयो! तपाईंको दर्ता नम्बर: ${ticket}`);
  });

  document.getElementById("trackSearchInput").addEventListener("input", (e) => {
    renderComplaints(e.target.value);
  });
}

function renderComplaints(query = "") {
  const q = query.trim().toLowerCase();
  const list = complaintsList.filter(c =>
    c.ticket.toLowerCase().includes(q) ||
    c.type.toLowerCase().includes(q) ||
    c.location.toLowerCase().includes(q)
  );

  document.getElementById("complaintsTrackerList").innerHTML = list.map(c => `
    <div class="list-row">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>#${c.ticket} • ${c.type}</strong>
        <span class="badge-gold">${c.status}</span>
      </div>
      <div class="muted-text">स्थान: ${c.location} | दर्ताकर्ता: ${c.name}</div>
      <p>${c.desc}</p>
      ${c.photo ? `<img src="${c.photo}" alt="Complaint photo" style="max-width:140px;border-radius:6px;margin-top:6px;" />` : ""}
    </div>
  `).join("") || `<p class="muted-text">कुनै गुनासो भेटिएन।</p>`;
}

window.downloadSampleTemplate = function(title) {
  const txt = `नमुना निवेदन (DEMO)\nनीलकण्ठ नगरपालिका, वडा नं. ५, धादिङ\nशीर्षक: ${title}\nनिवेदकको नाम: .................\nमिति: .................`;
  const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Hamro-Wada-5-Sample-Form.txt";
  a.click();
  URL.revokeObjectURL(url);
};

function setupTokenSystem() {
  document.getElementById("tokenForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const tokenNo = "TKN-" + Math.floor(10 + Math.random() * 89);
    const srv = document.getElementById("tokenServiceSelect").value;
    const name = document.getElementById("tokenCitizenName").value.trim();
    const box = document.getElementById("issuedTokenCard");
    box.classList.remove("hidden");
    box.innerHTML = `
      <strong>🎟️ नमुना डिजिटल टोकन: ${tokenNo} [DEMO]</strong>
      <div>नाम: ${name}</div>
      <div>सेवा: ${srv}</div>
      <small class="muted-text">कार्यालय समयभित्र आउँदा यो नमुना टोकन देखाउन सकिन्छ।</small>
    `;
  });
}

function setupPolls() { renderPolls(); }

function renderPolls() {
  const container = document.getElementById("pollOptionsContainer");
  const total = Object.values(pollVotes).reduce((a, b) => a + b, 0) || 1;

  container.innerHTML = Object.entries(pollVotes).map(([label, count]) => {
    const pct = Math.round((count / total) * 100);
    return `
      <div class="poll-option-box" onclick="castVote('${label}')">
        <div style="display:flex;justify-content:space-between;">
          <strong>${label}</strong>
          <span>${count} मत (${pct}%)</span>
        </div>
        <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join("");

  document.getElementById("totalVotesText").textContent = `कुल नमुना मत: ${total} (क्लिक गरेर मत दिनुहोस्)`;
}

window.castVote = function(label) {
  pollVotes[label] = (pollVotes[label] || 0) + 1;
  saveLS("ww5_polls", pollVotes);
  renderPolls();
};

function setupMapAndBeforeAfter() {
  const layer = document.getElementById("mapPinsLayer");
  const info = document.getElementById("selectedPinInfo");

  layer.innerHTML = WARD_DATA.mapPins.map(p => `
    <button class="map-pin" style="left:${p.x};top:${p.y};" onclick="selectPin('${p.id}')">${p.icon} ${p.label}</button>
  `).join("");

  window.selectPin = function(id) {
    const pin = WARD_DATA.mapPins.find(x => x.id === id);
    if (pin) info.innerHTML = `<strong>${pin.icon} ${pin.label}:</strong> ${pin.detail}`;
  };

  setBeforeAfterMode("before");
}

window.setBeforeAfterMode = function(mode) {
  const data = WARD_DATA.beforeAfter[mode];
  document.getElementById("btnBeforeMode").classList.toggle("active", mode === "before");
  document.getElementById("btnAfterMode").classList.toggle("active", mode === "after");
  document.getElementById("beforeAfterDisplay").innerHTML = `
    <div class="ba-box" style="background:${data.bg};">
      <span class="badge-gold" style="align-self:flex-start;margin-bottom:8px;">${data.badge}</span>
      <h4>${data.title}</h4>
      <p style="margin-top:6px;">${data.desc}</p>
    </div>
  `;
};

function setupAssistant() {
  const fab = document.getElementById("aiFabBtn");
  const drawer = document.getElementById("aiDrawer");
  const closeBtn = document.getElementById("closeAiBtn");
  const form = document.getElementById("aiChatForm");

  fab.addEventListener("click", () => drawer.classList.toggle("hidden"));
  closeBtn.addEventListener("click", () => drawer.classList.add("hidden"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("aiInput");
    askAssistant(input.value.trim());
    input.value = "";
  });
}

window.askAssistant = function(question) {
  if (!question) return;
  const msgs = document.getElementById("aiMessages");
  msgs.innerHTML += `<div class="ai-msg user">${question}</div>`;

  let reply = "यो नमुना (DEMO) सहायक हो। थप विवरणका लागि '📝 वडा सेवा र टोकन' वा '💰 बजेट र योजना' खण्ड हेर्नुहोस्।";
  if (question.includes("नाता")) {
    reply = "नाता प्रमाणित सिफारिसका लागि [DEMO]: निवेदकको नागरिकता, नातेदारको नागरिकता/जन्म दर्ता प्रतिलिपि र घरजग्गा प्रमाण कागजात आवश्यक पर्छ।";
  } else if (question.includes("बजेट")) {
    reply = "नमुना बजेट विवरण [DEMO]: वार्षिक नमुना बजेट रु. १,८०,००,००० मध्ये हालसम्म ६५% खर्च भएको नमुना तथ्याङ्क छ।";
  } else if (question.includes("एम्बुलेन्स") || question.includes("नम्बर")) {
    reply = "आकस्मिक नम्बरहरू: एम्बुलेन्स १०२, प्रहरी १००, दमकल १०१।";
  }

  msgs.innerHTML += `<div class="ai-msg bot">${reply}</div>`;
  msgs.scrollTop = msgs.scrollHeight;
};

function setupAdminModal() {
  const modal = document.getElementById("adminModal");
  document.getElementById("openAdminBtn").addEventListener("click", () => {
    renderAdminComplaints();
    modal.classList.remove("hidden");
  });
  document.getElementById("closeAdminBtn").addEventListener("click", () => modal.classList.add("hidden"));

  document.getElementById("adminNoticeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    noticesList.unshift({
      id: "n-" + Date.now(),
      title: "[ADMIN DEMO] " + document.getElementById("admNoticeTitle").value.trim(),
      date: "अहिले (DEMO)"
    });
    saveLS("ww5_notices", noticesList);
    e.target.reset();
    renderAll();
    alert("सूचना नमुना ड्यासबोर्डमा थपियो!");
  });
}

function renderAdminComplaints() {
  document.getElementById("adminComplaintStatusList").innerHTML = complaintsList.map((c, idx) => `
    <div class="list-row">
      <div><strong>#${c.ticket}</strong> — ${c.type}</div>
      <select onchange="changeComplaintStatus(${idx}, this.value)" style="margin-top:6px;padding:4px 8px;">
        <option value="दर्ता" ${c.status === "दर्ता" ? "selected" : ""}>दर्ता</option>
        <option value="प्रक्रियामा" ${c.status === "प्रक्रियामा" ? "selected" : ""}>प्रक्रियामा</option>
        <option value="समाधान" ${c.status === "समाधान" ? "selected" : ""}>समाधान</option>
      </select>
    </div>
  `).join("");
}

window.changeComplaintStatus = function(idx, val) {
  complaintsList[idx].status = val;
  saveLS("ww5_complaints", complaintsList);
  renderComplaints();
};
