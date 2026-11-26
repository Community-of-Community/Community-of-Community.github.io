const LANGUAGE_STORAGE_KEY = "coc-language";

const translations = {
  en: {
    "page.title": "Community of Community — Make friends. Share possibilities.",
    "page.description": "A public-benefit, non-commercial gathering place for people building independent communities. Meet peers, learn from each other, and try small collaborations.",
    skip: "Skip to content",
    "nav.label": "Main navigation",
    "nav.story": "What we do",
    "nav.members": "Members",
    "nav.contact": "Get in touch",
    "language.label": "Language",
    "hero.title": "Make friends. Share possibilities.",
    "hero.description": "A public-benefit, non-commercial gathering place for people building independent communities. Meet peers, share what works, and try small collaborations.",
    "hero.imageAlt": "Little friends share a campfire, surrounded by teal and coral community houses",
    "hero.caption": "Different homes. One warm fire.",
    "story.title": "Good things start with friends.",
    "story.lead": "A few small ways to get to know each other, wherever your community calls home.",
    "story.waveAlt": "Six cheerful little friends waving hello",
    "story.circleAlt": "Three friends hold hands in a circle",
    "story.homesAlt": "Independent community houses connected around a shared fire, the CoC logo",
    "story.oneTitle": "Say hello.",
    "story.oneBody": "Introduce your community, meet peer founders, and notice who is building nearby.",
    "story.twoTitle": "Share a spark.",
    "story.twoBody": "Swap lessons learned, cross-promote each other’s work, or trade a skill that helps both sides.",
    "story.threeTitle": "Make room.",
    "story.threeBody": "Try a small collaboration—an event, a dataset, a write-up—while each community keeps its own home.",
    "about.title": "Connect without merging.",
    "about.doTitle": "What we do",
    "about.dontTitle": "What we don’t do",
    "about.one": "We create space for introductions, mutual learning, and small public-benefit collaborations between independent communities.",
    "about.two": "We don’t run member communities, broker commercial access, or speak on anyone’s behalf. Participation is voluntary. The people involved decide what stays private and how they’re credited.",
    "members.title": "Founding members",
    "members.note": "The first friends around the fire. Each is an independent community.",
    "members.rba": "Research agents that help scientists move faster.",
    "members.nt": "Interactive research on the next wave of transformers.",
    "members.lm": "Multimodality is good.",
    "members.le": "Embodied AI for agents that act in the world.",
    "members.ow": "Open exploration of World–Action Model pretraining.",
    "members.sv": "Vision–language–action models for robotics.",
    "contact.title": "Come say hello.",
    "contact.lead": "Discord is where we meet. For public feedback or questions, use GitHub. Share personal contact details by email or in the form, not in public channels.",
    "contact.discord": "Join our Discord",
    "contact.issues": "GitHub Issues",
    "contact.discussions": "Discussions",
    "contact.email": "Email",
    "form.summaryTitle": "Introduce your community",
    "form.summaryNote": "Tell us a little about what you do and who you’d like to meet.",
    "form.required": "* Required fields",
    "form.name": "Your name",
    "form.community": "Community / project",
    "form.offer": "What can you share?",
    "form.offerPlaceholder": "A skill, a story, an idea…",
    "form.seeking": "What are you looking for?",
    "form.seekingPlaceholder": "Friends, feedback, collaborators…",
    "form.email": "Contact email",
    "form.wechat": "WeChat (optional)",
    "form.notes": "Anything else? (optional)",
    "form.privacy": "Delivered via FormSubmit to wayneyjin@gmail.com. Please don’t send confidential information.",
    "form.submit": "Send introduction",
    "form.mailto": "Open in email app",
    "form.sending": "Opening FormSubmit…",
    "form.success": "Thanks for saying hello!",
    "form.invalid": "Please complete the required fields and use a valid email.",
    "form.fieldRequired": "Please fill in this field; spaces alone won’t do.",
    "footer.note": "Little communities. A little closer.",
    "footer.github": "Site on GitHub",
    "footer.top": "Back to top"
  },
  zh: {
    "page.title": "Community of Community — 交朋友，一起探索可能。",
    "page.description": "为独立社区建设者而设的公益、非商业相聚空间。在这里认识同行、交流经验，尝试小型协作。",
    skip: "跳到主要内容",
    "nav.label": "主导航",
    "nav.story": "我们做什么",
    "nav.members": "成员",
    "nav.contact": "如何参与",
    "language.label": "语言",
    "hero.title": "交朋友，一起探索可能。",
    "hero.description": "为独立社区建设者而设的公益、非商业相聚空间。在这里认识同行、交流经验，尝试小型协作。",
    "hero.imageAlt": "小伙伴围炉而坐，周围是青绿与珊瑚色的社区小房子",
    "hero.caption": "各有小家，共享温暖。",
    "story.title": "好事情，从交朋友开始。",
    "story.lead": "无论你的社区在哪里，都可以从这些小事开始认识彼此。",
    "story.waveAlt": "六位可爱的小伙伴挥手打招呼",
    "story.circleAlt": "三位朋友手拉手围成一圈",
    "story.homesAlt": "独立社区的小房子围绕篝火相连，组成 CoC 标志",
    "story.oneTitle": "打个招呼。",
    "story.oneBody": "介绍你的社区，认识其他创始人，看看谁在附近一起建设。",
    "story.twoTitle": "分享火花。",
    "story.twoBody": "交流做事经验、互相宣传、交换能帮到彼此的技能。",
    "story.threeTitle": "留个位置。",
    "story.threeBody": "一起试一次小合作——活动、数据、短文都行——各自社区仍保持独立。",
    "about.title": "连接，但不合并。",
    "about.doTitle": "我们做什么",
    "about.dontTitle": "我们不做什么",
    "about.one": "我们为独立社区之间的介绍、相互学习，以及小型公益协作创造空间。",
    "about.two": "我们不代管成员社区、不做商业撮合，也不代表任何一方发声。参与完全自愿，由当事人决定哪些信息不公开、如何署名。",
    "members.title": "创始成员",
    "members.note": "最先围炉而坐的朋友们，每个社区都独立运作。",
    "members.rba": "帮助科研人员加速研究的智能体社区。",
    "members.nt": "面向下一代 Transformer 的交互式研究社区。",
    "members.lm": "Multimodality is good.",
    "members.le": "面向具身智能与行动智能体的研究社区。",
    "members.ow": "开放探索 World–Action Model 预训练。",
    "members.sv": "面向机器人的视觉—语言—行动模型。",
    "contact.title": "来打个招呼吧。",
    "contact.lead": "我们在 Discord 相聚；公开反馈和提问可以去 GitHub。个人联系方式请通过邮件或表单分享，不要发在公开频道。",
    "contact.discord": "加入 Discord",
    "contact.issues": "GitHub 议题",
    "contact.discussions": "讨论区",
    "contact.email": "联系邮箱",
    "form.summaryTitle": "介绍你的社区",
    "form.summaryNote": "聊聊你们在做什么、想认识哪些伙伴。",
    "form.required": "* 为必填项",
    "form.name": "你的称呼",
    "form.community": "社区 / 项目",
    "form.offer": "你想分享什么？",
    "form.offerPlaceholder": "一项技能，一个故事，一个点子……",
    "form.seeking": "你在寻找什么？",
    "form.seekingPlaceholder": "朋友、建议、协作伙伴……",
    "form.email": "联系邮箱",
    "form.wechat": "微信（选填）",
    "form.notes": "还有什么想说的？（选填）",
    "form.privacy": "通过 FormSubmit 发送至 wayneyjin@gmail.com，请勿填写机密信息。",
    "form.submit": "发送介绍",
    "form.mailto": "用邮箱客户端发送",
    "form.sending": "正在打开 FormSubmit……",
    "form.success": "谢谢你的这声你好！",
    "form.invalid": "请填写必填项，并提供有效邮箱。",
    "form.fieldRequired": "请填写此项，不能只有空格。",
    "footer.note": "小小的社区，更近了一点。",
    "footer.github": "网站源码",
    "footer.top": "回到顶部"
  }
};

const form = document.getElementById("intro-form");
const formPanel = document.getElementById("collaboration-form");
const statusMessage = document.getElementById("form-status");
const submitButton = form.querySelector('button[type="submit"]');
const submitLabel = document.getElementById("submit-label");
const mailtoFallback = document.getElementById("mailto-fallback");
const formHash = `#${formPanel.id}`;
let currentLanguage = "en";
let formState = "idle";

function translate(key) {
  return translations[currentLanguage][key] ?? translations.en[key] ?? key;
}

function renderFormState() {
  const sending = formState === "sending";
  submitButton.disabled = sending;
  form.setAttribute("aria-busy", String(sending));
  statusMessage.dataset.state = formState;
  submitLabel.textContent = translate(sending ? "form.sending" : "form.submit");
  statusMessage.textContent = formState === "idle" ? "" : translate(`form.${formState}`);
}

function setFormState(state) {
  formState = state;
  renderFormState();
}

function applyLanguage(language) {
  currentLanguage = Object.hasOwn(translations, language) ? language : "en";
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";
  document.title = translate("page.title");
  document.querySelector('meta[name="description"]').content = translate("page.description");
  const translatedAttributes = {
    "data-i18n": "textContent",
    "data-i18n-placeholder": "placeholder",
    "data-i18n-alt": "alt",
    "data-i18n-aria": "aria-label"
  };
  Object.entries(translatedAttributes).forEach(([dataAttribute, targetAttribute]) => {
    document.querySelectorAll(`[${dataAttribute}]`).forEach((element) => {
      const text = translate(element.getAttribute(dataAttribute));
      if (targetAttribute === "textContent") element.textContent = text;
      else element.setAttribute(targetAttribute, text);
    });
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
  });
  form.querySelectorAll("[required]").forEach((field) => field.setCustomValidity(""));
  renderFormState();
}

let savedLanguage = "en";
try {
  savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) || "en";
} catch {}
applyLanguage(savedLanguage);
document.querySelector(".language-switch").hidden = false;
mailtoFallback.hidden = false;
document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
    } catch {}
  });
});

if (["http:", "https:"].includes(window.location.protocol)) {
  const nextUrl = new URL(window.location.href);
  nextUrl.search = "";
  nextUrl.searchParams.set("submitted", "1");
  nextUrl.hash = formHash;
  form.elements.namedItem("_next").value = nextUrl.href;
}

const returnUrl = new URL(window.location.href);
if (returnUrl.hash === formHash) formPanel.open = true;
if (returnUrl.searchParams.get("submitted") === "1") {
  formPanel.open = true;
  setFormState("success");
  returnUrl.searchParams.delete("submitted");
  returnUrl.hash = formHash;
  try {
    window.history.replaceState(null, "", returnUrl.href);
  } catch {}
  window.requestAnimationFrame(() => statusMessage.focus());
}
window.addEventListener("hashchange", () => {
  if (window.location.hash === formHash) formPanel.open = true;
});
document.querySelectorAll(`a[href="${formHash}"]`).forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    formPanel.open = true;
    window.requestAnimationFrame(() => document.getElementById("intro-name").focus({ preventScroll: true }));
  });
});

function buildMailtoHref() {
  const value = (name) => (form.elements.namedItem(name)?.value || "").trim();
  const body = [
    `Name: ${value("name")}`, `Community / project: ${value("community")}`, "",
    "What I can offer:", value("offer"), "", "What I am looking for:", value("seeking"), "",
    `Contact email: ${value("email")}`,
    value("wechat") ? `WeChat: ${value("wechat")}` : "",
    value("notes") ? `Notes: ${value("notes")}` : ""
  ].filter(Boolean).join("\n");
  return `mailto:wayneyjin@gmail.com?subject=${encodeURIComponent("CoC — Collaboration Intro")}&body=${encodeURIComponent(body)}`;
}

function validateIntroduction() {
  form.querySelectorAll("[required]").forEach((field) => {
    field.setCustomValidity(field.value.trim() ? "" : translate("form.fieldRequired"));
  });
  if (form.reportValidity()) return true;
  setFormState("invalid");
  return false;
}

form.addEventListener("invalid", (event) => {
  event.target.setAttribute("aria-invalid", "true");
  setFormState("invalid");
}, true);
form.addEventListener("input", (event) => {
  if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)) return;
  event.target.setCustomValidity("");
  event.target.removeAttribute("aria-invalid");
  if (["invalid", "success"].includes(formState)) setFormState("idle");
});
form.addEventListener("submit", (event) => {
  if (formState === "sending" || !validateIntroduction() || form.elements.namedItem("_honey").value) {
    event.preventDefault();
    return;
  }
  setFormState("sending");
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted && formState === "sending") setFormState("idle");
});
mailtoFallback.addEventListener("click", () => {
  if (validateIntroduction()) window.location.href = buildMailtoHref();
});
