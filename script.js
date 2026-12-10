// Theme Toggle (Light / Dark Mode)
const THEME_STORAGE_KEY = "careerpath-theme";
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeColorMeta = document.getElementById("themeColorMeta");
const systemDarkQuery = window.matchMedia
  ? window.matchMedia("(prefers-color-scheme: dark)")
  : null;

function getInitialTheme() {
  const attrTheme = document.documentElement.getAttribute("data-theme");
  if (attrTheme === "dark" || attrTheme === "light") {
    return attrTheme;
  }
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return systemDarkQuery && systemDarkQuery.matches ? "dark" : "light";
}

function applyTheme(theme, persist = false) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;

  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", isDark ? "#0b1120" : "#f8f9fc");
  }

  if (themeToggleBtn) {
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    themeToggleBtn.setAttribute(
      "aria-label",
      isDark ? "화이트 모드로 전환" : "다크 모드로 전환"
    );
    themeToggleBtn.setAttribute(
      "title",
      isDark ? "현재 다크 모드 · 클릭하여 화이트 모드로 전환" : "현재 화이트 모드 · 클릭하여 다크 모드로 전환"
    );
  }

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }
}

applyTheme(getInitialTheme(), false);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, true);
  });
}

if (systemDarkQuery) {
  const handleSystemThemeChange = (event) => {
    try {
      if (localStorage.getItem(THEME_STORAGE_KEY)) return;
    } catch {
      // Ignore storage access errors
    }
    applyTheme(event.matches ? "dark" : "light", false);
  };

  if (typeof systemDarkQuery.addEventListener === "function") {
    systemDarkQuery.addEventListener("change", handleSystemThemeChange);
  } else if (typeof systemDarkQuery.addListener === "function") {
    systemDarkQuery.addListener(handleSystemThemeChange);
  }
}

// Mobile Navigation
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener("click", () => {
    const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  mobileNav.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}

// Report Preview Tabs
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = `panel-${btn.dataset.tab}`;

    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });

    tabPanels.forEach((panel) => {
      const isTarget = panel.id === targetId;
      panel.classList.toggle("active", isTarget);
      panel.hidden = !isTarget;
    });

    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
  });
});

// FAQ Accordion
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const isExpanded = question.getAttribute("aria-expanded") === "true";
    const answer = question.nextElementSibling;

    question.setAttribute("aria-expanded", String(!isExpanded));
    if (answer) {
      answer.hidden = isExpanded;
    }
  });
});

// Download Modal & Form
const downloadModal = document.getElementById("downloadModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const openModalTriggers = document.querySelectorAll(".open-download-modal");
const notifyForm = document.getElementById("notifyForm");
const formFeedback = document.getElementById("formFeedback");
const userEmailInput = document.getElementById("userEmail");

function openDownloadModal() {
  if (!downloadModal) return;
  downloadModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDownloadModal() {
  if (!downloadModal) return;
  downloadModal.hidden = true;
  document.body.style.overflow = "";
}

openModalTriggers.forEach((btn) => {
  btn.addEventListener("click", openDownloadModal);
});

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeDownloadModal);
}

if (downloadModal) {
  downloadModal.addEventListener("click", (event) => {
    if (event.target === downloadModal) {
      closeDownloadModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && downloadModal && !downloadModal.hidden) {
    closeDownloadModal();
  }
});

document.querySelectorAll(".store-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (formFeedback) {
      formFeedback.textContent = `${btn.dataset.store} 설치 페이지가 곧 연결됩니다. 아래 이메일로 바로 체험 링크를 받아보실 수도 있어요.`;
    }
  });
});

if (notifyForm && formFeedback && userEmailInput) {
  notifyForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = userEmailInput.value.trim();
    if (!email) return;
    formFeedback.textContent = `${email} 주소로 커리어패스 무료 검사 초대 링크를 전송했습니다.`;
    userEmailInput.value = "";
  });
}

// 3-Question Interactive Mini Assessment
const quizQuestions = [
  {
    tag: "질문 1 · 문제 해결 스타일",
    title: "새로운 프로젝트를 시작할 때 가장 먼저 끌리는 역할은?",
    options: [
      { label: "원인과 데이터를 파고들어 구조와 논리를 설계하기", type: "I" },
      { label: "기존 틀을 깨는 아이디어와 시각적 콘셉트 제안하기", type: "A" },
      { label: "팀원들과 의견을 조율하고 협업 분위기를 이끌기", type: "S" },
      { label: "목표와 성과를 정하고 실행 전략을 주도적으로 추진하기", type: "E" }
    ]
  },
  {
    tag: "질문 2 · 몰입 환경",
    title: "일할 때 가장 에너지가 올라가는 순간은 언제인가요?",
    options: [
      { label: "복잡한 문제를 나만의 분석으로 명쾌하게 풀어냈을 때", type: "I" },
      { label: "내 감각과 개성이 담긴 결과물이 세상에 나왔을 때", type: "A" },
      { label: "내 도움이나 조언으로 누군가 성장하고 문제를 해결할 때", type: "S" },
      { label: "도전적인 목표를 달성하고 실질적인 성과를 인정받을 때", type: "E" }
    ]
  },
  {
    tag: "질문 3 · 직업 가치관",
    title: "직업을 선택할 때 가장 포기하기 어려운 기준은?",
    options: [
      { label: "전문성을 깊게 쌓을 수 있는 지적 성장 기회", type: "I" },
      { label: "자유롭게 표현하고 주도적으로 일할 수 있는 자율성", type: "A" },
      { label: "사람들과 연결되며 사회적 가치를 만들어가는 보람", type: "S" },
      { label: "명확한 보상 체계와 빠른 커리어 확장 가능성", type: "E" }
    ]
  }
];

const quizProfiles = {
  I: {
    badge: "탐구형 (Investigative) 중심",
    title: "논리로 본질을 꿰뚫는 ‘분석 전략가’",
    desc: "호기심과 분석적 사고가 뛰어나 복잡한 현상에서 패턴을 찾아내는 데 강점이 있습니다. 전문성이 축적되는 연구·데이터·기획 직무에서 높은 만족도를 보입니다.",
    jobs: "데이터 애널리스트 · UX 리서처 · R&D 연구원 · 백엔드/AI 엔지니어"
  },
  A: {
    badge: "예술형 (Artistic) 중심",
    title: "새로운 관점을 설계하는 ‘크리에이티브 메이커’",
    desc: "틀에 박힌 업무보다 자율적인 환경에서 아이디어를 시각화하고 독창적인 해법을 제시할 때 몰입합니다. 콘텐츠·디자인·브랜딩 영역과 잘 어울립니다.",
    jobs: "프로덕트 디자이너 · 브랜드 전략가 · 콘텐츠 디렉터 · 크리에이티브 기획자"
  },
  S: {
    badge: "사회형 (Social) 중심",
    title: "사람과 성장을 연결하는 ‘공감형 코치’",
    desc: "타인의 니즈를 섬세하게 파악하고 소통을 통해 팀과 개인의 성장을 돕는 데 에너지를 얻습니다. 교육·HR·상담·커뮤니티 직무에서 빛을 발합니다.",
    jobs: "HR 피플 파트너 · 진로/커리어 코치 · 고객경험(CX) 매니저 · 에듀테크 기획자"
  },
  E: {
    badge: "진취형 (Enterprising) 중심",
    title: "목표를 현실로 만드는 ‘비즈니스 드라이버’",
    desc: "실행력과 설득력이 뛰어나 불확실한 상황에서도 방향을 정하고 성과를 만들어냅니다. 사업 개발·PM·마케팅 리더십 트랙에 적합합니다.",
    jobs: "프로덕트 매니저(PM) · 그로스 마케터 · 사업개발(BD) · 전략 컨설턴트"
  }
};

const quizContainer = document.getElementById("quizContainer");
const quizStepLabel = document.getElementById("quizStepLabel");
const quizProgressFill = document.getElementById("quizProgressFill");

let currentStep = 0;
let scores = { I: 0, A: 0, S: 0, E: 0 };

function renderQuiz() {
  if (!quizContainer) return;

  if (currentStep < quizQuestions.length) {
    const q = quizQuestions[currentStep];
    if (quizStepLabel) quizStepLabel.textContent = `${currentStep + 1} / ${quizQuestions.length}`;
    if (quizProgressFill) {
      quizProgressFill.style.width = `${((currentStep + 1) / quizQuestions.length) * 100}%`;
    }

    quizContainer.innerHTML = `
      <div class="quiz-question-tag">${q.tag}</div>
      <h3 class="quiz-question-title">${q.title}</h3>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt) =>
              `<button type="button" class="quiz-option-btn" data-type="${opt.type}">${opt.label}</button>`
          )
          .join("")}
      </div>
    `;

    quizContainer.querySelectorAll(".quiz-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.type;
        if (type && Object.prototype.hasOwnProperty.call(scores, type)) {
          scores[type] += 1;
        }
        currentStep += 1;
        renderQuiz();
      });
    });
  } else {
    if (quizStepLabel) quizStepLabel.textContent = "분석 완료";
    if (quizProgressFill) quizProgressFill.style.width = "100%";

    const topType = Object.keys(scores).reduce((best, key) =>
      scores[key] > scores[best] ? key : best
    , "I");
    const result = quizProfiles[topType];

    quizContainer.innerHTML = `
      <span class="quiz-result-badge">${result.badge}</span>
      <h3 class="quiz-question-title">${result.title}</h3>
      <p class="quiz-result-desc">${result.desc}</p>
      <div class="quiz-result-jobs">
        <strong>추천 직무 방향</strong>
        <span>${result.jobs}</span>
      </div>
      <div class="quiz-result-actions">
        <button type="button" class="btn btn-primary btn-sm" id="quizOpenModalBtn">전체 4대 정밀검사 받기</button>
        <button type="button" class="btn btn-outline btn-sm" id="quizRestartBtn">다시 테스트하기</button>
      </div>
    `;

    const quizOpenModalBtn = document.getElementById("quizOpenModalBtn");
    const quizRestartBtn = document.getElementById("quizRestartBtn");

    if (quizOpenModalBtn) {
      quizOpenModalBtn.addEventListener("click", openDownloadModal);
    }
    if (quizRestartBtn) {
      quizRestartBtn.addEventListener("click", () => {
        currentStep = 0;
        scores = { I: 0, A: 0, S: 0, E: 0 };
        renderQuiz();
      });
    }
  }
}

renderQuiz();

// Formspree Contact Form
const contactForm = document.getElementById("contactForm");
const contactSubmitBtn = document.getElementById("contactSubmitBtn");
const contactFeedback = document.getElementById("contactFeedback");

if (contactForm && contactSubmitBtn && contactFeedback) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    contactFeedback.textContent = "";
    contactFeedback.classList.remove("is-error");
    contactSubmitBtn.disabled = true;
    contactSubmitBtn.textContent = "전송 중...";

    try {
      const response = await fetch(contactForm.action, {
        method: contactForm.method,
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        contactFeedback.textContent = "문의가 정상적으로 접수되었습니다. 빠르게 확인 후 답변드리겠습니다.";
        contactForm.reset();
      } else {
        const data = await response.json().catch(() => null);
        const errorMsg =
          data && Array.isArray(data.errors) && data.errors.length > 0
            ? data.errors.map((err) => err.message).join(", ")
            : "전송 중 문제가 발생했습니다. 입력 내용을 확인한 뒤 다시 시도해 주세요.";
        contactFeedback.textContent = errorMsg;
        contactFeedback.classList.add("is-error");
      }
    } catch {
      contactFeedback.textContent = "네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
      contactFeedback.classList.add("is-error");
    } finally {
      contactSubmitBtn.disabled = false;
      contactSubmitBtn.textContent = "문의 보내기";
    }
  });
}
