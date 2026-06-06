const scenarioData = [
  {
    id: "coffee-shop",
    title: "Coffee Shop",
    category: "Social",
    level: "Beginner",
    description: "Ordering with confidence in a warm, everyday exchange.",
    color: "warning",
    about:
      "A friendly, low-pressure order at a neighborhood coffee counter. The goal is to ask for a drink, confirm the size, and reply naturally when the cashier offers a follow-up.",
    dialogue: [
      {
        id: "cs-1",
        speaker: "AI",
        text: "Hello! What can I get for you today?",
        translation: "你好！请问想点些什么？",
      },
      {
        id: "cs-2",
        speaker: "You",
        text: "I'd like a large latte, please.",
        translation: "我想要一杯大号拿铁，谢谢。",
      },
      {
        id: "cs-3",
        speaker: "AI",
        text: "Would you like anything else with that?",
        translation: "还需要别的吗？",
      },
      {
        id: "cs-4",
        speaker: "You",
        text: "Just water, thank you.",
        translation: "只要水，谢谢。",
      },
    ],
    tip: "“I'd like...” sounds more polite than “I want...” in service settings.",
    starter: "I'd like a medium latte, please.",
  },
  {
    id: "job-interview",
    title: "Job Interview",
    category: "Business",
    level: "Advanced",
    description: "A polished, formal conversation for interview confidence.",
    color: "primary",
    about:
      "This scenario focuses on introducing yourself, describing strengths, and answering a classic interview question with clarity and confidence.",
    dialogue: [
      {
        id: "ji-1",
        speaker: "AI",
        text: "Tell me about a project you're proud of.",
        translation: "请介绍一个你感到自豪的项目。",
      },
      {
        id: "ji-2",
        speaker: "You",
        text: "I led a small team to launch a new support workflow.",
        translation: "我带领一个小团队上线了新的支持流程。",
      },
      {
        id: "ji-3",
        speaker: "AI",
        text: "What did you learn from that experience?",
        translation: "你从那次经历中学到了什么？",
      },
      {
        id: "ji-4",
        speaker: "You",
        text: "I learned to balance speed with clarity.",
        translation: "我学会了在速度和清晰度之间取得平衡。",
      },
    ],
    tip: "Use one short result and one learning to keep your answer tight.",
    starter: "I led a team that improved the onboarding process.",
  },
  {
    id: "airport-checkin",
    title: "Airport Check-in",
    category: "Travel",
    level: "Intermediate",
    description: "Navigate a travel interaction without freezing up.",
    color: "secondary",
    about:
      "A practical airport check-in exchange. You will confirm your flight, baggage, and boarding pass details in a natural rhythm.",
    dialogue: [
      {
        id: "ac-1",
        speaker: "AI",
        text: "May I see your passport and ticket?",
        translation: "我可以看一下您的护照和机票吗？",
      },
      {
        id: "ac-2",
        speaker: "You",
        text: "Sure, here you go.",
        translation: "当然，给您。",
      },
      {
        id: "ac-3",
        speaker: "AI",
        text: "Do you have any checked luggage?",
        translation: "您有托运行李吗？",
      },
      {
        id: "ac-4",
        speaker: "You",
        text: "Yes, one suitcase.",
        translation: "有，一个行李箱。",
      },
    ],
    tip: "Short answers are best at the counter. Confidence beats perfect grammar.",
    starter: "Yes, I have one suitcase to check in.",
  },
  {
    id: "ordering-pizza",
    title: "Ordering Pizza",
    category: "Social",
    level: "Beginner",
    description: "Practice a simple order and a small follow-up question.",
    color: "warning",
    about:
      "This scenario mirrors a common food order. It is a great starter practice for polite requests and confirming toppings.",
    dialogue: [
      {
        id: "op-1",
        speaker: "AI",
        text: "Hello, welcome in!",
        translation: "你好，欢迎光临！",
      },
      {
        id: "op-2",
        speaker: "You",
        text: "I'd like a large pepperoni pizza, please.",
        translation: "我想要一个大号意大利辣香肠披萨。",
      },
      {
        id: "op-3",
        speaker: "AI",
        text: "Would you like anything to drink?",
        translation: "你想要喝点什么吗？",
      },
      {
        id: "op-4",
        speaker: "You",
        text: "Just a cola, thanks.",
        translation: "只要一杯可乐，谢谢。",
      },
    ],
    tip: "“I'd like...” is gentler than “I want...” and works very well in shops.",
    starter: "I'd like a large pepperoni pizza, please.",
  },
  {
    id: "checkin-assistance",
    title: "Check-in Assistance",
    category: "Travel",
    level: "Intermediate",
    description: "Get help at a hotel desk or kiosk with calm phrasing.",
    color: "secondary",
    about:
      "You are checking into a hotel and need to ask about your reservation and room key. The exchange stays simple and practical.",
    dialogue: [
      {
        id: "ca-1",
        speaker: "AI",
        text: "Welcome. Do you have a reservation?",
        translation: "欢迎。您有预订吗？",
      },
      {
        id: "ca-2",
        speaker: "You",
        text: "Yes, it's under Li.",
        translation: "有的，姓李。",
      },
      {
        id: "ca-3",
        speaker: "AI",
        text: "Could you fill in this form, please?",
        translation: "请填写这张表格。",
      },
      {
        id: "ca-4",
        speaker: "You",
        text: "Of course.",
        translation: "当然。",
      },
    ],
    tip: "“It's under...” is a very natural way to confirm a reservation name.",
    starter: "Yes, it's under Li.",
  },
  {
    id: "salary-negotiation",
    title: "Salary Negotiation",
    category: "Business",
    level: "Advanced",
    description: "A more confident, higher-stakes work conversation.",
    color: "primary",
    about:
      "This scenario practices framing your value, asking clear questions, and negotiating respectfully without sounding rigid.",
    dialogue: [
      {
        id: "sn-1",
        speaker: "AI",
        text: "What are your salary expectations?",
        translation: "你的薪资期望是什么？",
      },
      {
        id: "sn-2",
        speaker: "You",
        text: "Based on the role, I was hoping for a competitive offer.",
        translation: "基于这个岗位，我希望能有一个有竞争力的报价。",
      },
      {
        id: "sn-3",
        speaker: "AI",
        text: "Could you share a specific range?",
        translation: "你可以给出一个具体范围吗？",
      },
      {
        id: "sn-4",
        speaker: "You",
        text: "I'd be comfortable discussing a range after learning more.",
        translation: "在了解更多信息后，我愿意讨论一个范围。",
      },
    ],
    tip: "Keep the tone open. It helps the conversation feel collaborative.",
    starter: "I'd be happy to discuss a range after learning more.",
  },
];

const libraryData = [
  {
    id: "eloquence",
    word: "Eloquence",
    phonetic: "/ˈel.ə.kwəns/",
    meaning: "雄辩; 口才",
    note: "A polished, persuasive way of speaking.",
    example: "Her eloquence made the room go quiet.",
    tags: ["Business", "Saved"],
    recent: true,
  },
  {
    id: "pragmatic",
    word: "Pragmatic",
    phonetic: "/præɡˈmæt.ɪk/",
    meaning: "务实的; 实事求是的",
    note: "Focused on what works in practice.",
    example: "We took a pragmatic approach to the problem.",
    tags: ["Business"],
    recent: false,
  },
  {
    id: "meticulous",
    word: "Meticulous",
    phonetic: "/məˈtɪk.jə.ləs/",
    meaning: "细致的; 一丝不苟的",
    note: "Extremely careful about details.",
    example: "She keeps meticulous notes after every call.",
    tags: ["Work"],
    recent: true,
  },
  {
    id: "out-of-the-blue",
    word: "Out of the blue",
    phonetic: "Idiom",
    meaning: "出乎意料地; 突然",
    note: "Used when something happens unexpectedly.",
    example: "The invitation came out of the blue.",
    tags: ["Social"],
    recent: false,
  },
];

const reportMetrics = [
  { id: "pronunciation", label: "Pronunciation", value: 87, accent: "primary" },
  { id: "grammar", label: "Grammar", value: 79, accent: "secondary" },
  { id: "vocabulary", label: "Vocabulary", value: 91, accent: "warning" },
];

const state = {
  route: "dashboard",
  activeScenarioId: "coffee-shop",
  activeScenarioCategory: "All",
  scenarioSearch: "",
  librarySearch: "",
  libraryTab: "All",
  tutorListening: false,
  tutorDraft: "",
  translationOpen: new Set(),
  savedWords: new Set(["eloquence"]),
  reportFocus: "pronunciation",
  toast: "",
  toastTimer: null,
  chat: [
    {
      role: "ai",
      text: "That's wonderful! Can you tell me more about your favorite hobby and why you enjoy it?",
    },
    {
      role: "user",
      text: "I really like photography because it helps me capture moments.",
      correction: "Spelling: photography",
    },
    {
      role: "ai",
      text: "Photography is a great creative outlet. What's the best photo you've ever taken?",
    },
  ],
};

const routeLabels = {
  dashboard: { title: "Dashboard", subtitle: "Your daily learning home." },
  tutor: { title: "AI Tutor", subtitle: "A live practice space for speaking." },
  scenarios: { title: "Scenarios", subtitle: "Pick a situation and start talking." },
  library: { title: "Word Bank", subtitle: "Collect and review useful phrases." },
  report: { title: "Session Report", subtitle: "See how this lesson went." },
};

const app = document.querySelector("#app");

function icon(name) {
  const shapes = {
    logo: `<path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"></path><path d="M8.5 10.2 12 12l3.5-1.8"></path><path d="M12 12v4.2"></path>`,
    home: `<path d="M4 11.5 12 5l8 6.5V20H4z"></path><path d="M9 20v-6h6v6"></path>`,
    spark: `<path d="M12 2l1.7 5.3L19 9l-5.3 1.7L12 16l-1.7-5.3L5 9l5.3-1.7z"></path>`,
    play: `<path d="M9 7v10l8-5z"></path>`,
    arrowRight: `<path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path>`,
    arrowLeft: `<path d="M19 12H5"></path><path d="m11 6-6 6 6 6"></path>`,
    mic: `<path d="M12 15a3 3 0 0 0 3-3V7a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Z"></path><path d="M19 12a7 7 0 0 1-14 0"></path><path d="M12 19v3"></path>`,
    search: `<circle cx="11" cy="11" r="6"></circle><path d="m20 20-3.5-3.5"></path>`,
    translate: `<path d="M4 6h8"></path><path d="M8 4v2"></path><path d="M7 6c0 4-1.5 7-4 9"></path><path d="M4 15c2.2 0 4.2-1 6-3"></path><path d="M13 20h7"></path><path d="M16.5 9h-3l3.5 11 3.5-11h-3"></path>`,
    star: `<path d="m12 3 2.6 5.3 5.9.9-4.3 4.2 1 5.9L12 16.7 6.8 19.3l1-5.9-4.3-4.2 5.9-.9z"></path>`,
    library: `<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4H19v16H7.5A2.5 2.5 0 0 0 5 22z"></path><path d="M7 4v18"></path>`,
    chart: `<path d="M5 19V10"></path><path d="M10 19V6"></path><path d="M15 19v-8"></path><path d="M20 19V9"></path>`,
    back: `<path d="m15 6-6 6 6 6"></path>`,
    plus: `<path d="M12 5v14"></path><path d="M5 12h14"></path>`,
    volume: `<path d="M5 13h4l5 4V7l-5 4H5z"></path><path d="M16 9a4 4 0 0 1 0 6"></path><path d="M18.5 6.5a8 8 0 0 1 0 11"></path>`,
    clock: `<circle cx="12" cy="12" r="8"></circle><path d="M12 8v4l3 2"></path>`,
    bookmark: `<path d="M7 4h10v17l-5-3-5 3z"></path>`,
    badge: `<path d="M12 2l2.5 4.5 5 .5-3.7 3.4.9 4.9L12 13.8 7.3 15.3l.9-4.9L4.5 7l5-.5z"></path>`,
    medal: `<circle cx="12" cy="12" r="7"></circle><path d="m9 3 3 5 3-5"></path><path d="m9 21 3-5 3 5"></path>`,
    chevronDown: `<path d="m6 9 6 6 6-6"></path>`,
    translateSmall: `<path d="M4 6h7"></path><path d="M7.5 4v2"></path><path d="M7 6c0 3.5-1.2 6.5-3.5 8.5"></path><path d="M4 14.5c1.9 0 3.7-.7 5.4-2"></path><path d="M14 20h6"></path><path d="M17 10h-2.2l2.7 8 2.7-8H18"></path>`,
  };

  return `<svg viewBox="0 0 24 24" aria-hidden="true">${shapes[name] || shapes.spark}</svg>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function scenarioById(id) {
  return scenarioData.find((item) => item.id === id) ?? scenarioData[0];
}

function routeFromHash() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return "dashboard";
  if (hash.startsWith("scenario/")) return hash;
  if (routeLabels[hash]) return hash;
  return "dashboard";
}

function setRoute(route, options = {}) {
  const previous = state.route;
  state.route = route;
  if (options.scenarioId) state.activeScenarioId = options.scenarioId;
  if (options.replace) {
    history.replaceState(null, "", `#${route}`);
  } else if (window.location.hash.replace(/^#/, "") !== route) {
    history.pushState(null, "", `#${route}`);
  }
  if (previous !== route || options.skipRender !== true) {
    render();
  }
}

function setToast(message) {
  state.toast = message;
  renderToast();
  clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => {
    state.toast = "";
    renderToast();
  }, 1800);
}

function renderToast() {
  const node = document.querySelector("#toast");
  if (!node) return;
  node.textContent = state.toast;
  node.classList.toggle("is-visible", Boolean(state.toast));
}

function handleHashChange() {
  const route = routeFromHash();
  if (route !== state.route) {
    state.route = route;
    render();
  }
}

function render() {
  document.title = `SpeakFluent AI Coach${state.route !== "dashboard" ? " - " + routeLabels[state.route.split("/")[0]]?.title ?? "" : ""}`;
  app.innerHTML = `
    ${renderTopBar()}
    <main class="page">
      ${renderRoute()}
    </main>
    ${renderFloatingActions()}
    ${renderBottomNav()}
    <div id="toast" class="toast" role="status" aria-live="polite"></div>
  `;
  bindAutofill();
  renderToast();
}

function renderTopBar() {
  const routeKey = state.route.startsWith("scenario/") ? "scenarios" : state.route;
  const meta = routeLabels[routeKey] || routeLabels.dashboard;
  const backTarget = state.route.startsWith("scenario/") ? "scenarios" : state.route === "tutor" ? "dashboard" : state.route === "library" ? "dashboard" : state.route === "report" ? "dashboard" : "dashboard";
  const scenario = scenarioById(state.activeScenarioId);
  const left = state.route === "dashboard"
    ? `
      <div class="brand">
        <div class="brand-mark">${icon("logo")}</div>
        <div class="brand-title">
          <h1>EchoEnglish</h1>
          <p>SpeakFluent AI Coach</p>
        </div>
      </div>
    `
    : `
      <button class="back-button" data-route="${backTarget}" aria-label="Back">
        ${icon("arrowLeft")}
      </button>
      <div class="brand-title">
        <h1>${escapeHtml(meta.title)}</h1>
        <p>${escapeHtml(meta.subtitle)}</p>
      </div>
    `;

  const right = state.route === "dashboard"
    ? `
      <a class="pill" href="#report" data-route="report">
        ${icon("chart")}
        <span><strong>7</strong> day streak</span>
      </a>
      <a class="pill" href="#library" data-route="library">
        ${icon("library")}
        <span><strong>${state.savedWords.size}</strong> saved words</span>
      </a>
    `
    : `
      <div class="topbar-actions">
        <span class="pill">
          ${icon("spark")}
          <span>${escapeHtml(scenario.title)}</span>
        </span>
      </div>
    `;

  return `
    <header class="topbar">
      <div class="topbar-inner">
        ${left}
        <div class="topbar-actions">${state.route === "dashboard" ? right : right}</div>
      </div>
    </header>
  `;
}

function renderRoute() {
  if (state.route === "dashboard") return renderDashboard();
  if (state.route === "tutor") return renderTutor();
  if (state.route === "scenarios") return renderScenarios();
  if (state.route.startsWith("scenario/")) return renderScenarioDetail(state.route.split("/")[1]);
  if (state.route === "library") return renderLibrary();
  if (state.route === "report") return renderReport();
  return renderDashboard();
}

function renderDashboard() {
  const featured = scenarioData.slice(0, 3);
  const spotlight = libraryData[0];
  return `
    <section class="page-header">
      <div>
        <h2>Welcome back, Alex.</h2>
        <p>Practice a little every day and the app keeps the pace with you. Jump into a scenario, review the word bank, or keep your streak moving.</p>
      </div>
      <div class="button-row">
        <button class="button button-primary" data-action="start-practice">
          ${icon("play")}
          <span>Start Practice</span>
        </button>
        <button class="button button-secondary" data-route="scenarios">
          ${icon("arrowRight")}
          <span>Browse Scenarios</span>
        </button>
      </div>
    </section>

    <section class="panel hero-card">
      <div class="panel-inner hero-grid">
        <div>
          <p class="eyebrow">Daily Boost</p>
          <h3>Speak more naturally in the moments that matter.</h3>
          <p>Today’s session focuses on short, confident replies. Keep going for just a few minutes and the goal bar moves with real progress.</p>
          <div class="button-row">
            <button class="button button-primary" data-action="boost-goal">
              ${icon("spark")}
              <span>Continue Lesson</span>
            </button>
            <button class="button button-ghost" data-route="report">
              ${icon("chart")}
              <span>See Report</span>
            </button>
          </div>
        </div>
        <div class="hero-art" aria-hidden="true">
          ${icon("mic")}
        </div>
      </div>
      <div class="circle" aria-hidden="true"></div>
    </section>

    <section class="section grid-3">
      <div class="panel">
        <div class="panel-inner">
          <div class="section-head"><h4>Daily Goal</h4><span class="badge primary">15 / 20 mins</span></div>
          <div class="goal-meter"><span style="width: 75%"></span></div>
          <p class="scenario-copy">Just 5 more minutes to hit your streak.</p>
        </div>
      </div>
      <div class="panel">
        <div class="panel-inner">
          <div class="section-head"><h4>Streak</h4><span class="badge warning">7 days</span></div>
          <p class="scenario-copy">You’ve been consistent enough to keep momentum. Small sessions still count.</p>
        </div>
      </div>
      <div class="panel">
        <div class="panel-inner">
          <div class="section-head"><h4>Saved Words</h4><span class="badge secondary">${state.savedWords.size} in bank</span></div>
          <p class="scenario-copy">Your collection is growing with useful, reusable language patterns.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h4>Recommended Scenarios</h4>
        <button data-route="scenarios">View All</button>
      </div>
      <div class="scroll-row">
        ${featured.map(renderScenarioCard).join("")}
      </div>
    </section>

    <section class="section grid-2">
      <article class="panel">
        <div class="panel-inner">
          <div class="section-head">
            <h4>Word Spotlight</h4>
            <button data-route="library">Open Bank</button>
          </div>
          <div class="word-spotlight">
            <div class="word-icon">${icon("spark")}</div>
            <div>
              <h5>${escapeHtml(spotlight.word)}</h5>
              <p>${escapeHtml(spotlight.phonetic)}</p>
              <p class="example">${escapeHtml(spotlight.example)}</p>
            </div>
            <button class="icon-button ${state.savedWords.has(spotlight.id) ? "is-saved" : ""}" data-action="toggle-word" data-word="${spotlight.id}">
              ${icon("star")}
            </button>
          </div>
        </div>
      </article>
      <article class="panel">
        <div class="panel-inner">
          <div class="section-head">
            <h4>Quick Session</h4>
            <button data-route="tutor">Open Tutor</button>
          </div>
          <p class="scenario-copy">Your AI tutor is waiting with a short speaking prompt and instant spelling feedback.</p>
          <div class="callout">
            <strong>${escapeHtml(scenarioById(state.activeScenarioId).starter)}</strong>
            <p class="scenario-copy">Use this starter line if you want a quick warm-up before a longer session.</p>
          </div>
        </div>
      </article>
    </section>
  `;
}

function renderScenarioCard(scenario) {
  return `
    <button class="scenario-card" data-action="open-scenario" data-scenario="${scenario.id}">
      <div class="scenario-media">
        <div class="scenario-mark">${icon(scenario.color === "secondary" ? "spark" : scenario.color === "warning" ? "play" : "chart")}</div>
      </div>
      <div class="scenario-body">
        <h5 class="scenario-title">${escapeHtml(scenario.title)}</h5>
        <p class="scenario-copy">${escapeHtml(scenario.description)}</p>
        <div class="meta-row">
          <span class="badge ${scenario.color}">${escapeHtml(scenario.level)}</span>
          <span class="chip">${escapeHtml(scenario.category)}</span>
        </div>
      </div>
    </button>
  `;
}

function renderTutor() {
  const scenario = scenarioById(state.activeScenarioId);
  return `
    <section class="tutor-layout">
      <div class="panel">
        <div class="panel-inner tutor-stage">
          <div class="avatar-ring">
            <div class="waveform ${state.tutorListening ? "is-listening" : ""}" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
          </div>
          <div class="status-badge">
            ${icon("mic")}
            <span>${state.tutorListening ? "Sophie is listening..." : "Tap to speak with Sophie"}</span>
          </div>
          <div class="button-row" style="justify-content:center">
            <button class="button button-primary" data-action="toggle-listening">
              ${icon("mic")}
              <span>${state.tutorListening ? "Stop Listening" : "Hold to Speak"}</span>
            </button>
            <button class="button button-secondary" data-action="insert-starter">
              ${icon("spark")}
              <span>Insert Starter</span>
            </button>
          </div>
        </div>
      </div>
      <div class="feature-stack">
        <article class="panel">
          <div class="panel-inner">
            <div class="section-head">
              <h4>Now Practicing</h4>
              <span class="badge primary">${escapeHtml(scenario.title)}</span>
            </div>
            <p class="scenario-copy">${escapeHtml(scenario.about)}</p>
          </div>
        </article>

        <article class="panel">
          <div class="panel-inner">
            <div class="section-head">
              <h4>Conversation</h4>
              <button data-action="clear-chat">Reset</button>
            </div>
            <div class="chat-list">${state.chat.map(renderChatRow).join("")}</div>
          </div>
        </article>

        <article class="panel">
          <div class="panel-inner composer">
            <div class="section-head">
              <h4>Reply</h4>
              <span class="badge warning">Instant feedback</span>
            </div>
            <div class="search">
              <span class="search-icon">${icon("spark")}</span>
              <textarea id="tutor-draft" placeholder="Type a quick reply..." maxlength="180">${escapeHtml(state.tutorDraft)}</textarea>
            </div>
            <div class="composer-actions">
              <p class="composer-note">Try to keep replies short and natural. The app can correct spelling and show a gentle translation.</p>
              <button class="button button-primary" data-action="send-message">
                ${icon("arrowRight")}
                <span>Send</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  `;
}

function renderChatRow(message) {
  const isAi = message.role === "ai";
  return `
    <div class="chat-row ${isAi ? "ai" : "user"}">
      <div style="max-width:min(100%, 520px)">
        <div class="bubble ${isAi ? "ai" : "user"}">
          ${escapeHtml(message.text)}
        </div>
        ${message.correction ? `<div class="chat-meta error">${icon("spark")} ${escapeHtml(message.correction)}</div>` : ""}
        ${message.translation ? `<div class="chat-meta">${icon("translateSmall")} Translation available</div>` : ""}
      </div>
    </div>
  `;
}

function renderScenarios() {
  const filtered = scenarioData.filter((scenario) => {
    const matchesCategory = state.activeScenarioCategory === "All" || scenario.category === state.activeScenarioCategory;
    const haystack = `${scenario.title} ${scenario.description} ${scenario.category}`.toLowerCase();
    const matchesSearch = haystack.includes(state.scenarioSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ["All", "Travel", "Business", "Social", "Academic"];

  return `
    <section class="scenario-layout">
      <div class="panel">
        <div class="panel-inner controls">
          <div class="search">
            <span class="search-icon">${icon("search")}</span>
            <input id="scenario-search" type="text" placeholder="Find a scenario..." value="${escapeHtml(state.scenarioSearch)}" />
          </div>
          <div class="filter-row">
            ${categories
              .map(
                (category) => `
                  <button class="chip ${state.activeScenarioCategory === category ? "is-active" : ""}" data-action="set-scenario-filter" data-category="${category}">
                    ${escapeHtml(category)}
                  </button>
                `,
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-inner">
          <div class="section-head">
            <h4>Available Scenarios</h4>
            <span class="badge primary">${filtered.length} found</span>
          </div>
          <div class="scenario-list">
            ${filtered.length ? filtered.map(renderScenarioCard).join("") : `<div class="empty-state">No scenario matches that filter yet.</div>`}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderScenarioDetail(scenarioId) {
  const scenario = scenarioById(scenarioId);
  return `
    <section class="scenario-layout">
      <div class="feature-stack">
        <article class="panel">
          <div class="panel-inner">
            <div class="scenario-detail-hero">
              <div>
                <div class="meta-row" style="margin-top:0;margin-bottom:12px">
                  <span class="badge ${scenario.color}">${escapeHtml(scenario.level)}</span>
                  <span class="chip">${escapeHtml(scenario.category)}</span>
                </div>
                <h3 class="word-card-title" style="margin:0;font:800 28px/1.1 Montserrat, Inter, sans-serif;">${escapeHtml(scenario.title)}</h3>
                <p class="scenario-copy">${escapeHtml(scenario.description)}</p>
              </div>
              <div class="scenario-media" style="min-width:120px;border-radius:20px;">
                <div class="scenario-mark">${icon(scenario.color === "secondary" ? "spark" : scenario.color === "warning" ? "play" : "chart")}</div>
              </div>
            </div>
          </div>
        </article>

        <article class="panel">
          <div class="panel-inner">
            <div class="section-head">
              <h4>About this Scenario</h4>
              <button data-action="start-from-scenario">Start Practice</button>
            </div>
            <p class="scenario-copy">${escapeHtml(scenario.about)}</p>
            <div class="callout" style="margin-top:14px">
              <strong>Pro Tip</strong>
              <p class="scenario-copy">${escapeHtml(scenario.tip)}</p>
            </div>
          </div>
        </article>
      </div>

      <div class="feature-stack">
        <article class="panel">
          <div class="panel-inner">
            <div class="section-head">
              <h4>Sample Dialogue</h4>
              <span class="badge warning">Tap translation</span>
            </div>
            <div class="dialogue-list">
              ${scenario.dialogue.map(renderDialogueItem).join("")}
            </div>
          </div>
        </article>
      </div>
    </section>
  `;
}

function renderDialogueItem(line) {
  const open = state.translationOpen.has(line.id);
  const ai = line.speaker === "AI";
  return `
    <article class="dialogue-card">
      <div class="bubble ${ai ? "ai" : "user"}">
        ${escapeHtml(line.text)}
      </div>
      <button class="translation-toggle" data-action="toggle-translation" data-translation="${line.id}">
        ${icon("translateSmall")} ${open ? "Hide translation" : "Show translation"}
      </button>
      <div class="translation ${open ? "is-open" : ""}">
        ${escapeHtml(line.translation)}
      </div>
    </article>
  `;
}

function renderLibrary() {
  const filtered = libraryData.filter((entry) => {
    const matchesSearch = `${entry.word} ${entry.meaning} ${entry.note} ${entry.tags.join(" ")}`.toLowerCase().includes(state.librarySearch.toLowerCase());
    const matchesTab =
      state.libraryTab === "All" ||
      (state.libraryTab === "Saved" && state.savedWords.has(entry.id)) ||
      (state.libraryTab === "Recent" && entry.recent);
    return matchesSearch && matchesTab;
  });
  const selected = filtered[0] || libraryData[0];
  return `
    <section class="library-layout">
      <div class="feature-stack">
        <article class="panel">
          <div class="panel-inner controls">
            <div class="search">
              <span class="search-icon">${icon("search")}</span>
              <input id="library-search" type="text" placeholder="Search your bank..." value="${escapeHtml(state.librarySearch)}" />
            </div>
            <div class="filter-row">
              ${["All", "Saved", "Recent"]
                .map(
                  (tab) => `
                    <button class="chip ${state.libraryTab === tab ? "is-active" : ""}" data-action="set-library-tab" data-tab="${tab}">
                      ${escapeHtml(tab)}
                    </button>
                  `,
                )
                .join("")}
            </div>
          </div>
        </article>

        <article class="panel">
          <div class="panel-inner">
            <div class="section-head">
              <h4>Word Bank</h4>
              <span class="badge primary">${filtered.length} words</span>
            </div>
            <div class="word-list">
              ${filtered.length ? filtered.map(renderWordCard).join("") : `<div class="empty-state">No words match the current search.</div>`}
            </div>
          </div>
        </article>
      </div>

      <article class="panel">
        <div class="panel-inner">
          <div class="section-head">
            <h4>${escapeHtml(selected.word)}</h4>
            <button class="icon-button ${state.savedWords.has(selected.id) ? "is-saved" : ""}" data-action="toggle-word" data-word="${selected.id}">
              ${icon("star")}
            </button>
          </div>
          <p class="scenario-copy">${escapeHtml(selected.phonetic)}</p>
          <div class="callout" style="margin:16px 0">
            <strong>${escapeHtml(selected.meaning)}</strong>
            <p class="scenario-copy">${escapeHtml(selected.note)}</p>
          </div>
          <p class="scenario-copy"><strong>Example:</strong> ${escapeHtml(selected.example)}</p>
          <div class="meta-row" style="margin-top:16px">
            ${selected.tags.map((tag) => `<span class="badge ${tag === "Saved" ? "warning" : "primary"}">${escapeHtml(tag)}</span>`).join("")}
          </div>
        </div>
      </article>
    </section>
  `;
}

function renderWordCard(entry) {
  const saved = state.savedWords.has(entry.id);
  return `
    <article class="word-card">
      <div>
        <strong>${escapeHtml(entry.word)}</strong>
        <p>${escapeHtml(entry.phonetic)}</p>
        <div class="meaning">${escapeHtml(entry.meaning)}</div>
      </div>
      <button class="icon-button ${saved ? "is-saved" : ""}" data-action="toggle-word" data-word="${entry.id}">
        ${icon("star")}
      </button>
    </article>
  `;
}

function renderReport() {
  const metric = reportMetrics.find((item) => item.id === state.reportFocus) || reportMetrics[0];
  const activeScenario = scenarioById(state.activeScenarioId);
  return `
    <section class="report-layout">
      <div class="feature-stack">
        <article class="panel">
          <div class="panel-inner">
            <div class="section-head">
              <h4>Great Progress, Alex!</h4>
              <span class="badge primary">78th percentile</span>
            </div>
            <p class="scenario-copy">You’re improving faster than most learners in your level, and the pace looks good for short daily sessions.</p>
            <div class="score-grid" style="margin-top:16px">
              ${reportMetrics.map(renderMetricCard).join("")}
            </div>
          </div>
        </article>

        <article class="panel">
          <div class="panel-inner">
            <div class="section-head">
              <h4>Grammar Tips</h4>
              <span class="badge warning">Review</span>
            </div>
            <div class="dialogue-list">
              <div class="dialogue-card">
                <p class="scenario-copy" style="margin-top:0"><s>"I has a book for the class."</s></p>
                <p class="scenario-copy"><strong>"I have a book for the class."</strong></p>
                <p class="scenario-copy">Use the correct verb form for the subject and the sentence stays natural.</p>
              </div>
              <div class="dialogue-card">
                <p class="scenario-copy" style="margin-top:0"><strong>"Could you help me with this?"</strong></p>
                <p class="scenario-copy">Your tone here is polite and confident, which fits a tutoring scenario very well.</p>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div class="feature-stack">
        <article class="panel badge-panel">
          <div class="panel-inner">
            <div class="section-head">
              <h4 style="color:white">Vocabulary Expansion</h4>
              <span class="badge" style="background: rgba(255,255,255,0.16); color: white">${state.savedWords.size} saved</span>
            </div>
            <p style="color:rgba(255,255,255,0.88);margin:0 0 14px">You’ve mastered 12 new business terms today.</p>
            <div class="goal-meter" style="background: rgba(255,255,255,0.22)">
              <span style="width: 72%; background: linear-gradient(90deg, rgba(255,255,255,0.88), rgba(255,255,255,0.58))"></span>
            </div>
            <p style="color:rgba(255,255,255,0.8);margin:12px 0 0">Three sessions left to unlock this badge.</p>
          </div>
        </article>

        <article class="panel">
          <div class="panel-inner">
            <div class="section-head">
              <h4>Focus Metric</h4>
              <span class="badge ${metric.accent}">${escapeHtml(metric.label)}</span>
            </div>
            <div class="score-item" style="background: rgba(255,255,255,0.92)">
              <p class="scenario-copy" style="margin-top:0">Your current strongest area is highlighted below. Switch focus anytime to compare the different metrics.</p>
              <strong>${metric.value}%</strong>
              <div class="score-bar" style="margin-top:12px"><span style="width: ${metric.value}%"></span></div>
            </div>
            <div class="button-row">
              ${reportMetrics
                .map(
                  (item) => `
                    <button class="button ${state.reportFocus === item.id ? "button-primary" : "button-secondary"}" data-action="set-report-focus" data-metric="${item.id}">
                      ${escapeHtml(item.label)}
                    </button>
                  `,
                )
                .join("")}
            </div>
          </div>
        </article>

        <article class="panel">
          <div class="panel-inner">
            <div class="section-head">
              <h4>Next Step</h4>
              <button data-route="tutor">Back to Practice</button>
            </div>
            <p class="scenario-copy">Jump back into <strong>${escapeHtml(activeScenario.title)}</strong> or choose a different scenario to keep building momentum.</p>
            <div class="button-row">
              <button class="button button-primary" data-action="go-tutor-from-report">${icon("mic")}<span>Continue Practice</span></button>
              <button class="button button-secondary" data-route="library">${icon("library")}<span>Review Words</span></button>
            </div>
          </div>
        </article>
      </div>
    </section>
  `;
}

function renderMetricCard(metric) {
  return `
    <div class="score-item">
      <div class="section-head" style="margin-bottom:8px">
        <h5 style="margin:0;font:700 16px/1.2 Montserrat, Inter, sans-serif">${escapeHtml(metric.label)}</h5>
        <span class="badge ${metric.accent}">${metric.value}%</span>
      </div>
      <div class="score-bar"><span style="width: ${metric.value}%"></span></div>
    </div>
  `;
}

function renderBottomNav() {
  const routeRoot = state.route.startsWith("scenario/") ? "scenarios" : state.route;
  const items = [
    { route: "dashboard", label: "Home", icon: "home" },
    { route: "scenarios", label: "Scenarios", icon: "spark" },
    { route: "tutor", label: "Tutor", icon: "mic" },
    { route: "library", label: "Library", icon: "library" },
    { route: "report", label: "Report", icon: "chart" },
  ];

  return `
    <nav class="bottom-nav" aria-label="Primary">
      <div class="bottom-nav-inner">
        ${items
          .map(
            (item) => `
              <a class="nav-item ${routeRoot === item.route ? "is-active" : ""}" href="#${item.route}" data-route="${item.route}">
                ${icon(item.icon)}
                <span>${escapeHtml(item.label)}</span>
              </a>
            `,
          )
          .join("")}
      </div>
    </nav>
  `;
}

function renderFloatingActions() {
  if (state.route === "dashboard") return "";
  return `
    <div class="floating-actions" aria-hidden="false">
      <button class="icon-button" data-action="jump-to-top" title="Jump to top">${icon("arrowLeft")}</button>
      <button class="icon-button" data-action="show-hint" title="Show hint">${icon("spark")}</button>
    </div>
  `;
}

function bindAutofill() {
  const scenarioInput = document.querySelector("#scenario-search");
  if (scenarioInput) {
    scenarioInput.addEventListener("input", (event) => {
      state.scenarioSearch = event.target.value;
      render();
    });
  }

  const libraryInput = document.querySelector("#library-search");
  if (libraryInput) {
    libraryInput.addEventListener("input", (event) => {
      state.librarySearch = event.target.value;
      render();
    });
  }

  const tutorDraft = document.querySelector("#tutor-draft");
  if (tutorDraft) {
    tutorDraft.addEventListener("input", (event) => {
      state.tutorDraft = event.target.value;
    });
  }
}

function sendTutorMessage() {
  const scenario = scenarioById(state.activeScenarioId);
  const value = state.tutorDraft.trim();
  if (!value) {
    setToast("Type a reply first, then send it.");
    return;
  }

  state.chat = [
    ...state.chat,
    { role: "user", text: value },
    {
      role: "ai",
      text: `Nice. Try one slightly softer version: “${scenario.starter}”`,
    },
  ];
  state.tutorDraft = "";
  state.tutorListening = false;
  render();
  setToast("Reply sent and feedback added.");
}

function toggleListening() {
  state.tutorListening = !state.tutorListening;
  render();
  setToast(state.tutorListening ? "Listening mode started." : "Listening mode stopped.");
}

function insertStarter() {
  const scenario = scenarioById(state.activeScenarioId);
  state.tutorDraft = scenario.starter;
  render();
  setToast("Starter inserted into the reply box.");
}

function clearChat() {
  const scenario = scenarioById(state.activeScenarioId);
  state.chat = [
    {
      role: "ai",
      text: scenario.dialogue[0]?.text || "Let's begin.",
    },
  ];
  render();
  setToast("Conversation reset.");
}

function toggleTranslation(id) {
  if (state.translationOpen.has(id)) state.translationOpen.delete(id);
  else state.translationOpen.add(id);
  render();
}

function toggleWord(wordId) {
  if (state.savedWords.has(wordId)) {
    state.savedWords.delete(wordId);
    setToast("Removed from saved words.");
  } else {
    state.savedWords.add(wordId);
    setToast("Saved to your word bank.");
  }
  render();
}

function startPractice() {
  state.activeScenarioId = "coffee-shop";
  state.route = "tutor";
  history.pushState(null, "", "#tutor");
  render();
  setToast("Practice opened.");
}

function openScenario(id) {
  state.activeScenarioId = id;
  state.route = `scenario/${id}`;
  history.pushState(null, "", `#scenario/${id}`);
  render();
}

function setScenarioFilter(category) {
  state.activeScenarioCategory = category;
  render();
}

function setLibraryTab(tab) {
  state.libraryTab = tab;
  render();
}

function setReportFocus(metric) {
  state.reportFocus = metric;
  render();
}

function goTutorFromReport() {
  state.route = "tutor";
  history.pushState(null, "", "#tutor");
  render();
  setToast("Returning to practice.");
}

function jumpToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showHint() {
  const scenario = scenarioById(state.activeScenarioId);
  setToast(`Hint: ${scenario.tip}`);
}

function updateFromClick(event) {
  const target = event.target.closest("[data-action],[data-route]");
  if (!target) return;

  const route = target.dataset.route;
  if (route) {
    event.preventDefault();
    if (route === state.route) return;
    state.route = route;
    history.pushState(null, "", `#${route}`);
    render();
    return;
  }

  const action = target.dataset.action;
  switch (action) {
    case "open-scenario":
      openScenario(target.dataset.scenario);
      break;
    case "toggle-translation":
      toggleTranslation(target.dataset.translation);
      break;
    case "toggle-word":
      toggleWord(target.dataset.word);
      break;
    case "start-practice":
      startPractice();
      break;
    case "boost-goal":
      setToast("Goal boosted. You earned 2 extra minutes.");
      break;
    case "toggle-listening":
      toggleListening();
      break;
    case "insert-starter":
      insertStarter();
      break;
    case "send-message":
      sendTutorMessage();
      break;
    case "clear-chat":
      clearChat();
      break;
    case "set-scenario-filter":
      setScenarioFilter(target.dataset.category);
      break;
    case "set-library-tab":
      setLibraryTab(target.dataset.tab);
      break;
    case "set-report-focus":
      setReportFocus(target.dataset.metric);
      break;
    case "start-from-scenario":
      state.route = "tutor";
      history.pushState(null, "", "#tutor");
      render();
      setToast("Practice started from this scenario.");
      break;
    case "go-tutor-from-report":
      goTutorFromReport();
      break;
    case "jump-to-top":
      jumpToTop();
      break;
    case "show-hint":
      showHint();
      break;
    default:
      break;
  }
}

document.addEventListener("click", updateFromClick);
window.addEventListener("hashchange", handleHashChange);
window.addEventListener("popstate", handleHashChange);

state.route = routeFromHash();
render();
