const EMAIL = "hello@joshi.my";

const translations = {
  vi: {
    "nav.about": "Giới thiệu",
    "nav.projects": "Dự án",
    "nav.skills": "Kỹ năng",
    "nav.contact": "Liên hệ",
    "nav.cta": "Kết nối",
    "hero.status": "Sẵn sàng hợp tác & kết nối • joshi.my",
    "hero.greeting": "Xin chào, tôi là",
    "hero.subtitle":
      "Tôi thiết kế và xây dựng các sản phẩm số, ứng dụng web hiện đại và trải nghiệm tối giản, chú trọng vào hiệu năng, thẩm mỹ và tính thực tiễn.",
    "hero.btnProjects": "Xem dự án tiêu biểu",
    "hero.btnEmail": "Sao chép Email: hello@joshi.my",
    "card.roleLabel": "Lĩnh vực",
    "card.roleVal": "Digital & Web Design",
    "card.focusLabel": "Trọng tâm",
    "card.focusVal": "UI/UX, Web & Automation",
    "card.domainLabel": "Tên miền",
    "about.kicker": "01 / Giới thiệu",
    "about.title": "Tối giản trong thiết kế, chỉn chu trong vận hành",
    "about.p1":
      "Tôi yêu thích sự gọn gàng và hiệu quả trong từng sản phẩm: từ việc thiết kế giao diện web sạch sẽ, dễ dùng cho đến xây dựng các công cụ hỗ trợ công việc hằng ngày.",
    "about.p2":
      "Mỗi dự án cá nhân đều được chăm chút từ bố cục, trải nghiệm người dùng cho đến tốc độ tải và khả năng mở rộng lâu dài.",
    "about.c1Title": "Thiết kế & Giao diện",
    "about.c1Desc": "Ưu tiên sự tối giản, rõ ràng, hiển thị sắc nét trên cả máy tính lẫn điện thoại.",
    "about.c2Title": "Phát triển Web",
    "about.c2Desc": "Xây dựng website tốc độ cao, chuẩn SEO và tối ưu trải nghiệm người dùng.",
    "about.c3Title": "Vận hành & Thương hiệu",
    "about.c3Desc": "Quản lý tên miền riêng, email chuyên nghiệp và hạ tầng triển khai ổn định.",
    "projects.kicker": "02 / Dự án tiêu biểu",
    "projects.title": "Những sản phẩm đã xây dựng",
    "projects.p1Tag": "Web • Identity",
    "projects.p1Title": "joshi.my Personal Hub",
    "projects.p1Desc":
      "Trang web cá nhân tối giản trên nền tảng tĩnh tốc độ cao, tích hợp song ngữ Việt/Anh và hệ thống định danh tên miền riêng.",
    "projects.p2Tag": "Dự án mẫu 02",
    "projects.p2Title": "Landing Page & Portfolio",
    "projects.p2Desc":
      "Mẫu giới thiệu dịch vụ hoặc sản phẩm cá nhân tập trung vào khả năng chuyển đổi, bố cục thoáng và thời gian tải tức thì.",
    "projects.p3Tag": "Dự án mẫu 03",
    "projects.p3Title": "Công cụ & Tự động hóa",
    "projects.p3Desc":
      "Không gian dành cho các dự án cá nhân tiếp theo của bạn — dễ dàng cập nhật thêm liên kết, hình ảnh và mô tả chi tiết.",
    "skills.kicker": "03 / Kỹ năng",
    "skills.title": "Công nghệ & Nền tảng",
    "skills.g1": "Thiết kế & Frontend",
    "skills.g2": "Tên miền & Triển khai",
    "skills.g3": "Công cụ & Làm việc",
    "contact.kicker": "04 / Liên hệ",
    "contact.title": "Hãy cùng trao đổi",
    "contact.desc":
      "Bạn có câu hỏi về dự án, muốn hợp tác kỹ thuật hoặc cần trao đổi công việc? Hãy gửi tin nhắn trực tiếp qua email hoặc biểu mẫu bên cạnh.",
    "contact.copy": "Sao chép",
    "contact.locationLabel": "Vị trí",
    "form.name": "Họ và tên",
    "form.email": "Email của bạn",
    "form.message": "Nội dung",
    "form.submit": "Gửi qua Email",
    "form.note": "Biểu mẫu sẽ mở ứng dụng email mặc định của bạn để gửi tới hello@joshi.my.",
    "footer.rights": "All rights reserved.",
    "footer.top": "Lên đầu trang ↑",
    "toast.copied": "Đã sao chép: hello@joshi.my",
  },
  en: {
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "nav.cta": "Get in touch",
    "hero.status": "Open to connect & collaborate • joshi.my",
    "hero.greeting": "Hello, I'm",
    "hero.subtitle":
      "I design and build digital products, modern web applications, and clean minimalist experiences focused on performance, aesthetics, and practicality.",
    "hero.btnProjects": "View featured work",
    "hero.btnEmail": "Copy Email: hello@joshi.my",
    "card.roleLabel": "Field",
    "card.roleVal": "Digital & Web Design",
    "card.focusLabel": "Focus",
    "card.focusVal": "UI/UX, Web & Automation",
    "card.domainLabel": "Domain",
    "about.kicker": "01 / About",
    "about.title": "Minimal in design, dependable in execution",
    "about.p1":
      "I value clarity and efficiency in every product: from crafting clean, intuitive web interfaces to building practical tools for everyday workflows.",
    "about.p2":
      "Every personal project is carefully structured around layout, user experience, loading speed, and long-term maintainability.",
    "about.c1Title": "Design & Interface",
    "about.c1Desc": "Prioritizing minimalism and clarity across both desktop and mobile screens.",
    "about.c2Title": "Web Development",
    "about.c2Desc": "Building fast, SEO-ready static websites with smooth user interactions.",
    "about.c3Title": "Brand & Operations",
    "about.c3Desc": "Managing custom domains, professional email, and reliable cloud hosting.",
    "projects.kicker": "02 / Featured Projects",
    "projects.title": "Selected Work",
    "projects.p1Tag": "Web • Identity",
    "projects.p1Title": "joshi.my Personal Hub",
    "projects.p1Desc":
      "Clean, fast static personal website with bilingual VI/EN support and custom domain identity.",
    "projects.p2Tag": "Sample Project 02",
    "projects.p2Title": "Landing Page & Portfolio",
    "projects.p2Desc":
      "Personal showcase template focused on clear messaging, breathable layout, and instant load times.",
    "projects.p3Tag": "Sample Project 03",
    "projects.p3Title": "Tools & Automation",
    "projects.p3Desc":
      "A dedicated slot for your upcoming personal projects — easy to update with links, visuals, and details.",
    "skills.kicker": "03 / Skills",
    "skills.title": "Tech & Platforms",
    "skills.g1": "Design & Frontend",
    "skills.g2": "Domain & Deployment",
    "skills.g3": "Tools & Workflow",
    "contact.kicker": "04 / Contact",
    "contact.title": "Let's talk",
    "contact.desc":
      "Have a question about a project, technical collaboration, or work inquiry? Reach out directly via email or the form.",
    "contact.copy": "Copy",
    "contact.locationLabel": "Location",
    "form.name": "Your name",
    "form.email": "Your email",
    "form.message": "Message",
    "form.submit": "Send via Email",
    "form.note": "This form opens your default email client addressed to hello@joshi.my.",
    "footer.rights": "All rights reserved.",
    "footer.top": "Back to top ↑",
    "toast.copied": "Copied: hello@joshi.my",
  },
};

let currentLang = "vi";

const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("langToggle").textContent = lang === "vi" ? "EN" : "VI";
}

document.getElementById("langToggle").addEventListener("click", () => {
  applyLanguage(currentLang === "vi" ? "en" : "vi");
});

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Copy email
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
  } catch {
    const temp = document.createElement("input");
    temp.value = EMAIL;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
  }
  showToast(translations[currentLang]["toast.copied"]);
}

document.getElementById("copyEmailHero").addEventListener("click", copyEmail);
document.getElementById("copyEmailBtn").addEventListener("click", copyEmail);

// Mailto form
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  const subject = encodeURIComponent(`[joshi.my] Liên hệ từ ${name}`);
  const body = encodeURIComponent(`Họ tên: ${name}\nEmail: ${email}\n\nNội dung:\n${message}`);
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
});

// Footer year
document.getElementById("yearNow").textContent = String(new Date().getFullYear());
