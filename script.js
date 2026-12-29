const EMAIL = "hello@joshi.my";

/* ========== BILINGUAL COPY ========== */
const i18n = {
  vi: {
    "nav.cta": "Liên hệ ngay",
    "hero.line1": "LÝ QUỐC TRỌNG",
    "hero.line2": "DIGITAL STUDIO",
    "hero.line3": "WEB CAPSULE",
    "hero.bl": "THIẾT KẾ & SÁNG TẠO SỐ • TP.HCM",
    "hero.scroll": "CUỘN ĐỂ KHÁM PHÁ",
    "intro.tag": "GIỚI THIỆU • 01",
    "intro.text":
      "Một không gian số tối giản, ấm áp và có chiều sâu — nơi ý tưởng, thẩm mỹ và chuyển động hòa quyện thành trải nghiệm web đáng nhớ.",
    "intro.btn": "Xem bộ sưu tập",
    "intro.note": "Sẵn sàng để bạn thay ảnh cá nhân bất cứ lúc nào",
    "meaning.tag": "GIÁ TRỊ CỐT LÕI • 02",
    "meaning.title": "A color rich in meaning",
    "meaning.c1":
      "Nền tảng vững chắc, bố cục cân bằng và rõ ràng — tạo cảm giác tin cậy ngay từ giây đầu tiên truy cập.",
    "meaning.c2":
      "Chất liệu mộc mạc, chuyển động tự nhiên theo nhịp cuộn trang, không gượng ép hay rườm rà.",
    "meaning.c3":
      "Từng chi tiết màu sắc, tương phản và font chữ được trau chuốt như một ấn phẩm nghệ thuật.",
    "meaning.c4":
      "Sắc nâu ấm của Mocha Mousse mang lại cảm giác dịu mắt, gần gũi và tinh tế trên mọi màn hình.",
    "meaning.c5":
      "Dấu ấn cá nhân rõ nét của Lý Quốc Trọng (joshi.my) — chân thực, hiện đại và dễ mở rộng.",
    "bento.tag": "BỘ SƯU TẬP • 03",
    "bento.title": "A taste of what was in the capsule",
    "bento.sub":
      "Tất cả các ô ảnh bên dưới được thiết kế sẵn tỷ lệ và hiệu ứng chuyển động. Bạn chỉ cần thay đường dẫn ảnh của riêng mình là hoàn thiện.",
    "bento.btn1": "Xem dự án",
    "bento.btn2": "Bảng màu",
    "showcase.title": "Thoughtfully-shaped sections and containers",
    "sc.c1": "Điểm nhấn xanh cobalt #1A6BFC tạo sự phá cách trên nền nâu cacao trầm.",
    "sc.c2": "Bố cục chia đôi tỷ lệ vàng kết hợp typography chặt chẽ và khoảng thở rộng.",
    "sc.c3": "Chuyển động cuộn ngang mượt mà khi người xem lướt dọc xuống trang.",
    "sc.c4": "Logo gốc của bạn hòa hợp trọn vẹn trong hệ thống màu sắc & grid.",
    "palette.title": "Expand your palette",
    "pg.hint": "Thử kéo thả các vật thể xung quanh →",
    "pg.cta": "Craft your next project with joshi.my",
    "footer.desc":
      "Trang web cá nhân của Lý Quốc Trọng (Joshi). Lấy cảm hứng từ bảng màu Pantone Color of the Year 2025 — Mocha Mousse (#A47864).",
  },
  en: {
    "nav.cta": "Get in touch",
    "hero.line1": "LY QUOC TRONG",
    "hero.line2": "DIGITAL STUDIO",
    "hero.line3": "WEB CAPSULE",
    "hero.bl": "DESIGN & DIGITAL CRAFT • HCMC",
    "hero.scroll": "SCROLL TO EXPLORE",
    "intro.tag": "INTRO • 01",
    "intro.text":
      "A warm, tactile digital space where concept, editorial typography, and scroll-linked motion come together into one memorable web experience.",
    "intro.btn": "Explore capsule",
    "intro.note": "Ready for you to swap in your own photos anytime",
    "meaning.tag": "CORE VALUES • 02",
    "meaning.title": "A color rich in meaning",
    "meaning.c1":
      "Grounded structure and balanced composition that immediately inspire trust and clarity.",
    "meaning.c2":
      "Organic textures and fluid motion that respond effortlessly as you scroll through the page.",
    "meaning.c3":
      "Every shade, contrast ratio, and letterform is tuned like a crafted print publication.",
    "meaning.c4":
      "The warm hue of Mocha Mousse brings calm, effortless elegance to every viewport.",
    "meaning.c5":
      "Built uniquely around Lý Quốc Trọng (joshi.my) — authentic, modern, and easy to extend.",
    "bento.tag": "CAPSULE • 03",
    "bento.title": "A taste of what was in the capsule",
    "bento.sub":
      "Every visual slot below comes with built-in proportions and motion. Simply drop in your own photography when ready.",
    "bento.btn1": "View showcase",
    "bento.btn2": "Color palette",
    "showcase.title": "Thoughtfully-shaped sections and containers",
    "sc.c1": "Electric cobalt #1A6BFC accent cutting cleanly across deep cocoa.",
    "sc.c2": "Golden-ratio split layout balancing crisp display type with open space.",
    "sc.c3": "Smooth scroll-linked horizontal track driven by natural vertical scrolling.",
    "sc.c4": "Your original logo seamlessly integrated into the grid & color system.",
    "palette.title": "Expand your palette",
    "pg.hint": "Try dragging the objects around →",
    "pg.cta": "Craft your next project with joshi.my",
    "footer.desc":
      "Personal website of Lý Quốc Trọng (Joshi). Inspired by the Pantone Color of the Year 2025 — Mocha Mousse (#A47864).",
  },
};

let currentLang = "vi";
const langBtn = document.getElementById("langToggle");

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = i18n[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  langBtn.textContent = lang === "vi" ? "EN" : "VI";
}
langBtn.addEventListener("click", () => setLang(currentLang === "vi" ? "en" : "vi"));

/* ========== TOAST ========== */
const toast = document.getElementById("toast");
let toastTimer = null;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ========== SCROLL-LINKED MOTION ENGINE ========== */
const topbar = document.getElementById("topbar");
const heroStage = document.getElementById("hero");
const heroSticky = heroStage.querySelector(".hero-sticky");
const heroMedia = document.getElementById("heroMedia");
const heroReveal = document.getElementById("heroReveal");

const showcaseStage = document.getElementById("showcase");
const showcaseTrack = document.getElementById("showcaseTrack");

const paletteStage = document.getElementById("palette");
const paletteCurtain = document.getElementById("paletteCurtain");

function clamp(v, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function getProgress(section) {
  const rect = section.getBoundingClientRect();
  const total = Math.max(1, section.offsetHeight - window.innerHeight);
  return clamp(-rect.top / total);
}

let ticking = false;
function updateScrollEffects() {
  ticking = false;

  // 1. Hero sticky invert + sliding sand reveal panel
  const hp = getProgress(heroStage);
  const invertP = clamp((hp - 0.14) / 0.25);
  heroMedia.style.opacity = String(1 - invertP);
  heroSticky.classList.toggle("is-inverted", invertP > 0.5);
  topbar.classList.toggle("is-scrolled", hp > 0.24);

  const revealP = clamp((hp - 0.34) / 0.52);
  heroReveal.style.transform = `translate3d(0, ${(1 - revealP) * 100}%, 0)`;

  // 2. Sticky horizontal scroll showcase
  const sp = getProgress(showcaseStage);
  const maxShift = Math.max(0, showcaseTrack.scrollWidth - window.innerWidth + 64);
  showcaseTrack.style.transform = `translate3d(${-sp * maxShift}px, 0, 0)`;

  // 3. Morphing cocoa curtain shrinking into center Mocha Mousse swatch
  const pp = getProgress(paletteStage);
  const curtainP = clamp(pp / 0.55);
  const insetX = curtainP * 42;
  const insetY = curtainP * 24;
  paletteCurtain.style.clipPath = `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}%)`;
  paletteCurtain.style.opacity = String(clamp(1 - (pp - 0.38) / 0.22));
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(updateScrollEffects);
  }
}, { passive: true });
window.addEventListener("resize", updateScrollEffects);
updateScrollEffects();

/* ========== 5-COLUMN ACCORDION ========== */
const accCols = document.querySelectorAll(".acc-col");
accCols.forEach((col) => {
  const activate = () => {
    accCols.forEach((c) => c.classList.remove("is-active"));
    col.classList.add("is-active");
  };
  col.addEventListener("click", activate);
  col.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate();
    }
  });
});

/* ========== 5-SWATCH PALETTE SWITCHER ========== */
const palettes = [
  {
    name: "SUBTLE CONTRASTS",
    colors: ["#436374", "#B09382", "#A47864", "#6A5650", "#869AA3"],
  },
  {
    name: "UNIQUELY BALANCED",
    colors: ["#FF9786", "#9E4D8B", "#A47864", "#0077A8", "#D9AE48"],
  },
  {
    name: "FLORAL PATHWAYS",
    colors: ["#7091C8", "#A691B9", "#A47864", "#CBA695", "#D6CFC4"],
  },
];

const paletteNameEl = document.getElementById("paletteName");
const swatches = document.querySelectorAll(".swatch");
const ptabs = document.querySelectorAll(".ptab");

function applyPalette(idx) {
  const pal = palettes[idx];
  paletteNameEl.textContent = pal.name;
  ptabs.forEach((t, i) => {
    const active = i === idx;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", String(active));
  });
  swatches.forEach((sw, i) => {
    const hex = pal.colors[i];
    const paint = sw.querySelector(".swatch-paint");
    const label = sw.querySelector("strong");
    sw.dataset.hex = hex;
    paint.style.clipPath = "inset(100% 0 0 0)";
    setTimeout(() => {
      paint.style.backgroundColor = hex;
      paint.style.clipPath = "inset(0 0 0 0)";
      label.textContent = hex;
    }, i * 55);
  });
}

ptabs.forEach((tab) => {
  tab.addEventListener("click", () => applyPalette(Number(tab.dataset.palette)));
});

swatches.forEach((sw) => {
  sw.addEventListener("click", async () => {
    const hex = sw.dataset.hex || "#A47864";
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      const tmp = document.createElement("input");
      tmp.value = hex;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
    }
    showToast(`Copied ${hex}`);
  });
});

applyPalette(0);

/* ========== DRAGGABLE STICKER PLAYGROUND ========== */
const stickers = document.querySelectorAll(".sticker");
let topZ = 10;

stickers.forEach((el) => {
  let dragging = false;
  let startX = 0, startY = 0;
  let offsetX = 0, offsetY = 0;

  el.addEventListener("pointerdown", (e) => {
    dragging = true;
    topZ += 1;
    el.style.zIndex = String(topZ);
    el.classList.add("is-dragging");
    startX = e.clientX - offsetX;
    startY = e.clientY - offsetY;
    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    offsetX = e.clientX - startX;
    offsetY = e.clientY - startY;
    el.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) rotate(${offsetX * 0.04}deg)`;
  });

  const endDrag = () => {
    dragging = false;
    el.classList.remove("is-dragging");
  };
  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", endDrag);
});

/* ========== COPY EMAIL ========== */
document.getElementById("copyEmailBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
  } catch {
    const tmp = document.createElement("input");
    tmp.value = EMAIL;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    document.body.removeChild(tmp);
  }
  showToast(`Copied ${EMAIL}`);
});

/* ========== PREVIEW MODAL ========== */
const modal = document.getElementById("previewModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll("[data-preview]").forEach((btn) => {
  btn.addEventListener("click", () => {
    modalTitle.textContent = btn.dataset.preview;
    modalDesc.textContent = btn.dataset.desc;
    modal.hidden = false;
  });
});

modalClose.addEventListener("click", () => (modal.hidden = true));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.hidden = true;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.hidden = true;
});
