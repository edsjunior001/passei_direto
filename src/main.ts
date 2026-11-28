import "./style.css";
import {
  createLocalAccount,
  getSignedInUser,
  hasLocalAccount,
  signInLocally,
  signOutLocally,
} from "./auth";
import { studyModules, sourceDocuments } from "./catalog";
import { mockExams } from "./data/mockExams";
import type { AnswerLetter, MockExam, MockQuestion, Subject } from "./data/types";
import { calculateExamResult, shuffleQuestions, subjectLabels } from "./quiz";

type AppView = "home" | "materials" | "simulations" | "sources" | "quiz" | "results";

const appRoot = document.querySelector<HTMLElement>("#app");
if (!appRoot) throw new Error("Elemento principal da aplicação não encontrado.");
const root: HTMLElement = appRoot;

let userName = getSignedInUser();
let view: AppView = "home";
let authError = "";
let selectedModuleId = studyModules[0].id;
let activeExam: MockExam | undefined;
let activeQuestions: MockQuestion[] = [];
let answers: Partial<Record<string, AnswerLetter>> = {};
let discursiveAnswers: Record<string, string> = {};
let discursiveScores: Partial<Record<string, number>> = {};
let examResult: ReturnType<typeof calculateExamResult> | undefined;

const subjectOrder: Subject[] = ["portuguese", "logical", "municipal", "specific"];

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderLogin(): string {
  const accountExists = hasLocalAccount();

  return `
    <main class="login-layout">
      <section class="login-story" aria-label="Apresentação do curso">
        <a class="brand brand-light" href="/" aria-label="Passei Direto - início">
          <span class="brand-mark" aria-hidden="true">pd</span>
          <span>Passei Direto</span>
        </a>
        <div class="login-story-copy">
          <span class="eyebrow eyebrow-light">SUA JORNADA COMEÇA AQUI</span>
          <h1>Prepare-se para<br />ir mais longe.</h1>
          <p>Uma plataforma local de estudos para o cargo 508 — Auditor de Controle Interno, Tecnologia da Informação.</p>
        </div>
        <div class="login-story-foot">
          <span class="story-dot" aria-hidden="true"></span>
          <span>Seu progresso e sua conta ficam neste navegador.</span>
        </div>
        <div class="login-orbit login-orbit-one" aria-hidden="true"></div>
        <div class="login-orbit login-orbit-two" aria-hidden="true"></div>
      </section>

      <section class="login-panel">
        <div class="login-panel-inner">
          <div class="mobile-brand brand">
            <span class="brand-mark" aria-hidden="true">pd</span>
            <span>Passei Direto</span>
          </div>
          <span class="eyebrow">ACESSO LOCAL</span>
          <h2>${accountExists ? "Que bom ter você de volta." : "Crie seu acesso."}</h2>
          <p class="muted">${accountExists ? "Entre com a conta salva neste navegador." : "Seu primeiro acesso cria uma conta local, sem cadastro em serviços externos."}</p>

          <form id="auth-form" class="auth-form">
            <label for="username">Nome de usuário</label>
            <input id="username" name="username" type="text" autocomplete="username" minlength="3" required placeholder="Como podemos chamar você?" />
            <label for="password">Senha</label>
            <input id="password" name="password" type="password" autocomplete="${accountExists ? "current-password" : "new-password"}" minlength="6" required placeholder="Mínimo de 6 caracteres" />
            <p class="form-error" role="alert" ${authError ? "" : "hidden"}>${escapeHtml(authError)}</p>
            <button class="button button-primary button-wide" type="submit" data-testid="auth-submit">
              ${accountExists ? "Entrar na plataforma" : "Criar conta local"}
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <p class="privacy-note">
            <span aria-hidden="true">⌑</span>
            A senha é protegida por hash no navegador e não é enviada a nenhum servidor.
          </p>
        </div>
      </section>
    </main>
  `;
}

function renderNavigation(): string {
  const navigation: Array<{ id: AppView; label: string; icon: string }> = [
    { id: "home", label: "Visão geral", icon: "⌂" },
    { id: "materials", label: "Material de estudos", icon: "▤" },
    { id: "simulations", label: "Simulados", icon: "◷" },
    { id: "sources", label: "Documentos fonte", icon: "↗" },
  ];

  return navigation
    .map(
      (item) => `
        <button class="nav-link ${view === item.id ? "is-active" : ""}" type="button" data-nav="${item.id}" aria-label="${item.label}" title="${item.label}" ${view === item.id ? 'aria-current="page"' : ""}>
          <span class="nav-icon" aria-hidden="true">${item.icon}</span>
          <span>${item.label}</span>
        </button>
      `,
    )
    .join("");
}

function renderShell(content: string): string {
  return `
    <div class="app-shell">
      <aside class="sidebar">
        <a class="brand" href="/" aria-label="Passei Direto - início">
          <span class="brand-mark" aria-hidden="true">pd</span>
          <span>Passei Direto</span>
        </a>
        <div class="sidebar-label">CURSO</div>
        <nav class="main-nav" aria-label="Navegação principal">${renderNavigation()}</nav>
        <div class="sidebar-spacer"></div>
        <div class="sidebar-course">
          <span class="course-code">508</span>
          <div>
            <strong>Auditor de Controle Interno</strong>
            <span>Tecnologia da Informação</span>
          </div>
        </div>
        <p class="sidebar-local"><span class="story-dot" aria-hidden="true"></span> Conteúdo disponível offline</p>
      </aside>

      <div class="workspace">
        <header class="topbar">
          <div class="topbar-context"><span class="context-dot" aria-hidden="true"></span> Área de estudos</div>
          <div class="topbar-account">
            <span class="avatar" aria-hidden="true">${escapeHtml((userName ?? "A").slice(0, 1).toUpperCase())}</span>
            <span class="topbar-username">${escapeHtml(userName ?? "")}</span>
            <button class="button button-quiet button-small" type="button" data-action="logout" data-testid="logout">Sair</button>
          </div>
        </header>
        <main class="main-content">${content}</main>
        <footer class="app-footer">
          <span>Feito para estudar com foco.</span>
          <span>Dados salvos localmente neste navegador.</span>
        </footer>
      </div>
    </div>
  `;
}

function renderHome(): string {
  return `
    <section class="welcome-row">
      <div>
        <span class="eyebrow">SEU PRÓXIMO PASSO</span>
        <h1>Olá, ${escapeHtml(userName ?? "")}.</h1>
        <p class="muted">Um pouco de constância hoje faz diferença no dia da prova.</p>
      </div>
      <div class="exam-date-chip"><span class="date-icon" aria-hidden="true">▦</span><span>Prova prevista · 24 jan 2027</span></div>
    </section>

    <section class="hero-card">
      <div class="hero-card-content">
        <span class="hero-kicker">CARGO 508 · CONTAGEM / MG</span>
        <h2>Auditor de Controle Interno<br /><span>— Tecnologia da Informação</span></h2>
        <p>Estude por área do conhecimento e pratique com os simulados da apostila, em uma experiência organizada para você.</p>
        <div class="hero-actions">
          <button class="button button-light" type="button" data-nav="materials">Explorar material <span aria-hidden="true">→</span></button>
          <button class="button button-ghost-light" type="button" data-nav="simulations">Ir para simulados</button>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="hero-ring hero-ring-outer"></div>
        <div class="hero-ring hero-ring-inner"></div>
        <div class="hero-art-core"><span>508</span><small>TI</small></div>
        <span class="hero-art-label">FOCO · MÉTODO · CONSTÂNCIA</span>
      </div>
    </section>

    <section class="stats-grid" aria-label="Resumo do curso">
      <article class="stat-card"><span class="stat-icon stat-violet" aria-hidden="true">▤</span><div><strong>15</strong><span>módulos de estudo</span></div><span class="stat-arrow" aria-hidden="true">↗</span></article>
      <article class="stat-card"><span class="stat-icon stat-green" aria-hidden="true">✓</span><div><strong>10</strong><span>simulados completos</span></div><span class="stat-arrow" aria-hidden="true">↗</span></article>
      <article class="stat-card"><span class="stat-icon stat-amber" aria-hidden="true">◎</span><div><strong>450</strong><span>questões objetivas</span></div><span class="stat-arrow" aria-hidden="true">↗</span></article>
    </section>

    <section class="section-block">
      <div class="section-heading">
        <div><span class="eyebrow">CONTINUE SUA PREPARAÇÃO</span><h2>O que você quer estudar?</h2></div>
      </div>
      <div class="path-grid">
        <button class="path-card path-study" type="button" data-nav="materials">
          <span class="path-card-icon" aria-hidden="true">▤</span>
          <span class="path-card-text"><strong>Material de estudos</strong><small>Conteúdo dividido por área, com acesso às apostilas originais.</small></span>
          <span class="path-card-arrow" aria-hidden="true">→</span>
        </button>
        <button class="path-card path-practice" type="button" data-nav="simulations">
          <span class="path-card-icon" aria-hidden="true">◷</span>
          <span class="path-card-text"><strong>Fazer um simulado</strong><small>Questões em ordem aleatória, correção e revisão no final.</small></span>
          <span class="path-card-arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </section>

    <section class="notice-card">
      <span class="notice-icon" aria-hidden="true">i</span>
      <div><strong>Uma nota importante sobre a correção</strong><p>O Anexo III confirma os pesos e a distribuição das questões objetivas. A prova de títulos vale 6,5 pontos e é classificatória, mas não é calculada neste simulador. A discursiva exige autoavaliação com base no espelho; o sistema não corrige textos automaticamente.</p></div>
      <button class="text-link" type="button" data-nav="sources">Ver documentos fonte <span aria-hidden="true">→</span></button>
    </section>
  `;
}

function renderMaterials(): string {
  const selectedModule =
    studyModules.find((module) => module.id === selectedModuleId) ?? studyModules[0];
  const pdfUrl = `/materials/study-guide.pdf#page=${selectedModule.firstPage}&zoom=page-width`;
  const modules = studyModules
    .map(
      (module) => `
        <button class="module-link ${module.id === selectedModule.id ? "is-selected" : ""}" type="button" data-module-id="${module.id}" aria-current="${module.id === selectedModule.id ? "true" : "false"}">
          <span class="module-number">${String(studyModules.indexOf(module) + 1).padStart(2, "0")}</span>
          <span class="module-link-copy"><strong>${escapeHtml(module.title)}</strong><small>${escapeHtml(module.description)}</small></span>
          <span class="module-chevron" aria-hidden="true">›</span>
        </button>
      `,
    )
    .join("");

  return `
    <section class="page-heading">
      <div><span class="eyebrow">BIBLIOTECA DO CURSO</span><h1>Material de estudos</h1><p class="muted">Selecione uma área para abrir o trecho correspondente da apostila original.</p></div>
      <a class="button button-secondary" href="/materials/study-guide.pdf" target="_blank" rel="noopener">Abrir apostila completa <span aria-hidden="true">↗</span></a>
    </section>

    <section class="materials-layout">
      <div class="module-list" aria-label="Áreas de conhecimento">${modules}</div>
      <div class="reader-panel">
        <div class="reader-toolbar">
          <div><span class="reader-file-icon" aria-hidden="true">PDF</span><div><strong>${escapeHtml(selectedModule.title)}</strong><small>Apostila de estudos · páginas ${selectedModule.firstPage}${selectedModule.lastPage !== selectedModule.firstPage ? `–${selectedModule.lastPage}` : ""}</small></div></div>
          <a class="reader-open-link" href="${pdfUrl}" target="_blank" rel="noopener">Abrir em nova aba <span aria-hidden="true">↗</span></a>
        </div>
        <iframe class="pdf-frame" src="${pdfUrl}" title="Apostila: ${escapeHtml(selectedModule.title)}" data-testid="material-viewer"></iframe>
        <div class="reader-fallback">Se a pré-visualização não aparecer neste navegador, use “Abrir em nova aba” ou “Abrir apostila completa”.</div>
      </div>
    </section>

    <aside class="notice-card notice-warm">
      <span class="notice-icon" aria-hidden="true">!</span>
      <div><strong>Tópico complementar identificado no plano</strong><p>O plano de estudos menciona AFO (Lei nº 4.320/1964 e LRF), mas esse assunto não aparece como seção na apostila de estudos fornecida. Nenhum conteúdo adicional foi inventado; consulte as fontes oficiais.</p></div>
      <button class="text-link" type="button" data-nav="sources">Consultar fontes <span aria-hidden="true">→</span></button>
    </aside>
  `;
}

function renderSimulations(): string {
  const cards = mockExams
    .map(
      (exam, index) => `
        <article class="simulation-card">
          <div class="simulation-card-top"><span class="simulation-number">${String(index + 1).padStart(2, "0")}</span><span class="simulation-tag">${index === 9 ? "RETA FINAL" : "SIMULADO"}</span></div>
          <h2>${escapeHtml(exam.title)}</h2>
          <p>45 questões objetivas · 2 questões discursivas</p>
          <button class="button button-secondary button-wide" type="button" data-action="start-exam" data-exam-id="${exam.id}" data-testid="start-${exam.id}">Começar simulado <span aria-hidden="true">→</span></button>
        </article>
      `,
    )
    .join("");

  return `
    <section class="page-heading">
      <div><span class="eyebrow">PRÁTICA E REVISÃO</span><h1>Simulados</h1><p class="muted">Escolha uma prova. A ordem das questões muda a cada novo acesso.</p></div>
      <div class="question-count-chip"><strong>450</strong><span>questões objetivas</span></div>
    </section>
    <div class="scoring-note"><span class="notice-icon" aria-hidden="true">i</span><p><strong>Como funciona a pontuação:</strong> conforme o Anexo III, são 10 questões de Língua Portuguesa (peso 2), 5 de Raciocínio Lógico (peso 2), 10 de Conhecimentos Gerais do Município (peso 1) e 20 de Conhecimentos Específicos (peso 3), totalizando 45 questões e 100 pontos. A aprovação objetiva exige 60% e nenhum conteúdo zerado. A discursiva vale 30 pontos, com mínimo de 18; sua nota é autodeclarada. A prova de títulos vale 6,5 pontos, é classificatória e não integra este simulado.</p></div>
    <section class="simulation-grid" aria-label="Lista de simulados">${cards}</section>
  `;
}

function renderSources(): string {
  const studyGuide = {
    title: "Apostila completa de estudos",
    description: "Material original de preparação para o cargo 508, organizado em 15 módulos.",
    href: "/materials/study-guide.pdf",
    label: "Abrir apostila de estudos",
  };
  const documents = [studyGuide, ...sourceDocuments];
  const cards = documents
    .map(
      (document) => `
        <article class="source-card">
          <span class="source-icon" aria-hidden="true">PDF</span>
          <div><h2>${escapeHtml(document.title)}</h2><p>${escapeHtml(document.description)}</p></div>
          <a class="text-link" href="${document.href}" target="_blank" rel="noopener">${escapeHtml(document.label)} <span aria-hidden="true">↗</span></a>
        </article>
      `,
    )
    .join("");

  return `
    <section class="page-heading">
      <div><span class="eyebrow">REFERÊNCIAS LOCAIS</span><h1>Documentos fonte</h1><p class="muted">Os arquivos abaixo foram incluídos sem alteração e ficam disponíveis neste dispositivo.</p></div>
    </section>
    <section class="source-grid" aria-label="Documentos originais">${cards}</section>
    <aside class="notice-card"><span class="notice-icon" aria-hidden="true">i</span><div><strong>Conteúdo fiel às fontes</strong><p>As questões, gabaritos e espelhos foram transcritos da apostila de simulados. Possíveis inconsistências do material foram mantidas, sem correção silenciosa.</p></div></aside>
  `;
}

function renderQuestion(question: MockQuestion): string {
  const options = (["A", "B", "C", "D"] as const)
    .map(
      (letter) => `
        <label class="answer-option" for="answer-${question.id}-${letter}">
          <input id="answer-${question.id}-${letter}" type="radio" name="answer-${question.id}" value="${letter}" data-question-id="${question.id}" />
          <span class="answer-letter">${letter}</span>
          <span class="answer-text">${escapeHtml(question.options[letter])}</span>
        </label>
      `,
    )
    .join("");

  return `
    <article class="question-card" data-testid="question-${question.id}" data-question-id="${question.id}">
      <div class="question-meta"><span>Questão ${String(question.number).padStart(2, "0")}</span><span class="meta-separator" aria-hidden="true">·</span><span>${subjectLabels[question.subject]}</span><span class="weight-pill">peso ${question.weight}</span></div>
      <h2>${escapeHtml(question.prompt)}</h2>
      <div class="answer-list">${options}</div>
    </article>
  `;
}

function renderDiscursive(exam: MockExam): string {
  return exam.discursive
    .map(
      (question, index) => `
        <article class="discursive-card">
          <div class="discursive-heading"><span class="discursive-number">D${index + 1}</span><div><span class="eyebrow">QUESTÃO DISSERTATIVA · 15 PONTOS</span><h2>${escapeHtml(question.prompt)}</h2></div></div>
          <label for="essay-${question.id}">Sua resposta <span>máximo sugerido: 10 linhas</span></label>
          <textarea id="essay-${question.id}" name="essay-${question.id}" rows="5" required maxlength="2500" data-discursive-id="${question.id}" placeholder="Escreva sua resposta aqui..."></textarea>
          <div class="essay-evaluation">
            <div class="essay-guidance">${question.answerKey ? "Depois de responder, compare sua resposta ao espelho da apostila." : "A apostila fornecida não inclui espelho de resposta para esta questão."}</div>
            <label for="score-${question.id}">Nota autodeclarada <span>0 a 15</span></label>
            <input id="score-${question.id}" type="number" min="0" max="15" step="0.5" required data-score-id="${question.id}" aria-label="Nota autodeclarada da questão discursiva ${index + 1}, de 0 a 15" />
          </div>
        </article>
      `,
    )
    .join("");
}

function renderQuiz(): string {
  if (!activeExam) return renderShell(renderSimulations());
  const questionCards = activeQuestions.map(renderQuestion).join("");
  const examNumber = activeExam.id.slice(-2);

  return renderShell(`
    <section class="quiz-heading">
      <button class="back-link" type="button" data-action="back-to-simulations"><span aria-hidden="true">←</span> Todos os simulados</button>
      <div class="quiz-title-row"><div><span class="eyebrow">SIMULADO ${examNumber} · ORDEM ALEATÓRIA</span><h1>${escapeHtml(activeExam.title)}</h1></div><div class="quiz-total"><strong>45</strong><span>questões</span></div></div>
      <div class="quiz-progress-track"><span id="quiz-progress-bar" style="width: 0%"></span></div>
      <p class="quiz-progress-label"><span><strong id="answered-count" data-testid="answered-count">0</strong> de 45 questões respondidas</span><span>As questões discursivas são autoavaliadas.</span></p>
    </section>

    <form id="quiz-form">
      <section class="question-list" aria-label="Questões objetivas">${questionCards}</section>
      <section class="discursive-section">
        <div class="section-heading"><div><span class="eyebrow">SEGUNDA ETAPA</span><h2>Questões discursivas</h2><p class="muted">O edital prevê 30 pontos e mínimo de 18. Para cada resposta, considere conhecimento (6), pertinência (3), linguagem (1,5), estrutura (3) e clareza (1,5); compare com o espelho e informe sua autoavaliação.</p></div><span class="discursive-total">30 pontos</span></div>
        <div class="discursive-list">${renderDiscursive(activeExam)}</div>
      </section>
      <div class="quiz-submit-panel">
        <div><strong>Pronto para conferir seu resultado?</strong><p>Revise suas respostas. A correção será exibida ao final.</p></div>
        <button class="button button-primary" type="submit" data-testid="finish-quiz">Finalizar simulado <span aria-hidden="true">→</span></button>
      </div>
    </form>
  `);
}

function renderResults(): string {
  if (!activeExam || !examResult) return renderShell(renderSimulations());
  const result = examResult;
  const questionReview = result.questionResults
    .map(({ question, selectedAnswer, isCorrect }) => {
      const selectedText = selectedAnswer
        ? `${selectedAnswer}) ${question.options[selectedAnswer]}`
        : "Não respondida";
      const correctText = `${question.correctAnswer}) ${question.options[question.correctAnswer]}`;
      return `
        <article class="review-item ${isCorrect ? "review-correct" : "review-incorrect"}" data-testid="review-question" data-question-id="${question.id}">
          <div class="review-status"><span aria-hidden="true">${isCorrect ? "✓" : "×"}</span><span>Questão ${String(question.number).padStart(2, "0")}</span><strong>${isCorrect ? "Acertou" : "Errou"}</strong></div>
          <p class="review-prompt">${escapeHtml(question.prompt)}</p>
          <p class="review-answer"><span>Sua resposta</span>${escapeHtml(selectedText)}</p>
          <p class="review-answer review-correct-answer" data-testid="review-correct-answer"><span>Gabarito da apostila</span>${escapeHtml(correctText)}</p>
        </article>
      `;
    })
    .join("");
  const subjectCards = subjectOrder
    .map((subject) => {
      const score = result.subjectResults[subject];
      return `<article class="subject-score"><span>${subjectLabels[subject]}</span><strong>${score.points} <small>/ ${score.maximum} pts</small></strong><small>${score.correct} de ${score.total} corretas</small></article>`;
    })
    .join("");
  const discursiveReview = activeExam.discursive
    .map((question, index) => `
      <article class="discursive-review-card">
        <div class="discursive-review-heading"><strong>Discursiva ${index + 1}</strong><span>Nota autodeclarada: ${discursiveScores[question.id]}/15</span></div>
        <p class="review-prompt">${escapeHtml(question.prompt)}</p>
        <div class="discursive-review-response"><span>Sua resposta</span><p>${escapeHtml(discursiveAnswers[question.id] ?? "")}</p></div>
        ${question.answerKey ? `<details class="answer-key"><summary>Ver espelho de resposta</summary><p>${escapeHtml(question.answerKey)}</p></details>` : '<p class="missing-answer-key">A apostila fornecida não inclui espelho de resposta para esta questão.</p>'}
      </article>
    `)
    .join("");
  const statusText = result.passed ? "Aprovado na simulação" : "Reprovado nesta simulação";

  return renderShell(`
    <section class="result-banner ${result.passed ? "result-pass" : "result-fail"}">
      <div class="result-mark" aria-hidden="true">${result.passed ? "✓" : "!"}</div>
      <div><span class="eyebrow">${result.passed ? "BOM TRABALHO" : "RESULTADO DO SIMULADO"}</span><h1 data-testid="result-status">${statusText}</h1><p>${result.passed ? "Você alcançou os mínimos da objetiva e da discursiva informada." : "Confira os critérios abaixo e revise as questões antes de tentar novamente."}</p></div>
      <div class="result-total"><strong data-testid="objective-points">${result.objectivePoints}</strong><span>/ <span data-testid="objective-maximum">${result.objectiveMaximum}</span> pontos<br />objetiva</span></div>
    </section>

    <section class="result-criteria" aria-label="Critérios de aprovação">
      <article class="criterion-card ${result.objectivePassed ? "criterion-pass" : "criterion-fail"}"><span class="criterion-check" aria-hidden="true">${result.objectivePassed ? "✓" : "×"}</span><div><strong>Prova objetiva</strong><p>${result.objectivePassed ? "Mínimo de 60% e nenhum conteúdo zerado." : "Exige 60% dos pontos e ao menos um acerto em cada conteúdo."}</p></div><b data-testid="objective-status">${result.objectivePassed ? "Aprovado" : "Reprovado"}</b></article>
      <article class="criterion-card ${result.discursivePassed ? "criterion-pass" : "criterion-fail"}"><span class="criterion-check" aria-hidden="true">${result.discursivePassed ? "✓" : "×"}</span><div><strong>Prova discursiva</strong><p>Exige no mínimo 18/30 pontos. Nota autodeclarada.</p></div><b data-testid="discursive-status">${result.discursivePassed ? "Aprovado" : "Reprovado"}</b></article>
    </section>

    <section class="section-block result-subjects">
      <div class="section-heading"><div><span class="eyebrow">PONTUAÇÃO POR CONTEÚDO</span><h2>Seu desempenho</h2></div><span class="discursive-total" data-testid="discursive-points">Discursiva: ${result.discursivePoints}/30</span></div>
      <div class="subject-score-grid">${subjectCards}</div>
    </section>

    <section class="section-block discursive-review">
      <div class="section-heading"><div><span class="eyebrow">AUTOAVALIAÇÃO</span><h2>Revisão das respostas discursivas</h2><p class="muted">Compare seus textos aos espelhos da apostila e confira as notas informadas.</p></div></div>
      <div class="discursive-review-list">${discursiveReview}</div>
    </section>

    <section class="section-block review-section">
      <div class="section-heading"><div><span class="eyebrow">CORREÇÃO</span><h2>Questões certas e erradas</h2><p class="muted">${result.questionResults.filter((item) => item.isCorrect).length} acertos · ${result.questionResults.filter((item) => !item.isCorrect).length} erros ou não respondidas</p></div></div>
      <div class="review-list">${questionReview}</div>
    </section>

    <aside class="notice-card"><span class="notice-icon" aria-hidden="true">i</span><div><strong>Sobre este resultado de treino</strong><p>Pesos e distribuição objetiva foram conferidos no Anexo III, disponível em Documentos fonte. A nota discursiva é autodeclarada, então este resultado não certifica aprovação no concurso. A prova de títulos (6,5 pontos, classificatória) não é calculada no simulado.</p></div></aside>
    <div class="result-actions"><button class="button button-secondary" type="button" data-action="back-to-simulations">Voltar aos simulados</button><button class="button button-primary" type="button" data-action="go-home">Ir para o início</button></div>
  `);
}

function render(): void {
  userName = getSignedInUser();
  if (!userName) {
    root.innerHTML = renderLogin();
    return;
  }

  if (view === "quiz") {
    root.innerHTML = renderQuiz();
  } else if (view === "results") {
    root.innerHTML = renderResults();
  } else {
    const content =
      view === "materials"
        ? renderMaterials()
        : view === "simulations"
          ? renderSimulations()
          : view === "sources"
            ? renderSources()
            : renderHome();
    root.innerHTML = renderShell(content);
  }
}

function updateQuizProgress(): void {
  const answeredCount = Object.keys(answers).length;
  const count = document.querySelector<HTMLElement>("#answered-count");
  const progressBar = document.querySelector<HTMLElement>("#quiz-progress-bar");
  if (count) count.textContent = String(answeredCount);
  if (progressBar) progressBar.style.width = `${(answeredCount / 45) * 100}%`;
}

root.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest<HTMLElement>("[data-nav], [data-action], [data-module-id]");
  if (!button) return;

  if (button.dataset.nav) {
    const destination = button.dataset.nav;
    if (
      destination !== "home" &&
      destination !== "materials" &&
      destination !== "simulations" &&
      destination !== "sources"
    ) {
      return;
    }
    view = destination;
    render();
    return;
  }

  if (button.dataset.moduleId) {
    selectedModuleId = button.dataset.moduleId;
    view = "materials";
    render();
    return;
  }

  switch (button.dataset.action) {
    case "logout":
      signOutLocally();
      activeExam = undefined;
      view = "home";
      render();
      break;
    case "start-exam": {
      activeExam = mockExams.find((exam) => exam.id === button.dataset.examId);
      if (!activeExam) throw new Error("Simulado não encontrado.");
      activeQuestions = shuffleQuestions(activeExam.questions);
      answers = {};
      discursiveAnswers = {};
      discursiveScores = {};
      examResult = undefined;
      view = "quiz";
      render();
      window.scrollTo({ top: 0, behavior: "auto" });
      break;
    }
    case "back-to-simulations":
      view = "simulations";
      render();
      window.scrollTo({ top: 0, behavior: "auto" });
      break;
    case "go-home":
      view = "home";
      render();
      window.scrollTo({ top: 0, behavior: "auto" });
      break;
  }
});

root.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!(event.target instanceof HTMLFormElement)) return;

  if (event.target.id === "auth-form") {
    const formData = new FormData(event.target);
    const username = formData.get("username");
    const password = formData.get("password");
    if (typeof username !== "string" || typeof password !== "string") return;

    try {
      userName = hasLocalAccount()
        ? await signInLocally(username, password)
        : await createLocalAccount(username, password);
      authError = "";
      view = "home";
      render();
    } catch (error) {
      authError =
        error instanceof Error ? error.message : "Não foi possível concluir o acesso local.";
      render();
    }
    return;
  }

  if (event.target.id === "quiz-form" && activeExam) {
    for (const question of activeExam.discursive) {
      if (!discursiveAnswers[question.id]?.trim()) {
        document.querySelector<HTMLTextAreaElement>(`[data-discursive-id="${question.id}"]`)?.focus();
        return;
      }
      if (discursiveScores[question.id] === undefined) {
        document.querySelector<HTMLInputElement>(`[data-score-id="${question.id}"]`)?.focus();
        return;
      }
    }

    examResult = calculateExamResult(activeExam, answers, discursiveScores);
    view = "results";
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
  }
});

root.addEventListener("change", (event) => {
  if (!(event.target instanceof HTMLInputElement)) return;
  const input = event.target;
  if (input.type !== "radio" || !input.dataset.questionId) return;

  const answer = input.value;
  if (answer !== "A" && answer !== "B" && answer !== "C" && answer !== "D") return;
  answers[input.dataset.questionId] = answer;
  updateQuizProgress();
});

root.addEventListener("input", (event) => {
  if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)) {
    return;
  }
  const field = event.target;
  if (field instanceof HTMLTextAreaElement && field.dataset.discursiveId) {
    discursiveAnswers[field.dataset.discursiveId] = field.value;
    return;
  }
  if (field instanceof HTMLInputElement && field.dataset.scoreId) {
    const score = field.value === "" ? undefined : Number(field.value);
    if (score === undefined || !Number.isFinite(score)) {
      delete discursiveScores[field.dataset.scoreId];
    } else {
      discursiveScores[field.dataset.scoreId] = score;
    }
  }
});

render();
