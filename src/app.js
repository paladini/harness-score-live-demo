const slides = [...document.querySelectorAll('.slide')].map((slide) => {
  if (!(slide instanceof HTMLElement)) throw new Error('A slide is not an HTML element.');
  return slide;
});
const navNode = document.querySelector('#slide-nav');
const progressLabelNode = document.querySelector('#progress-label');
const progressBarNode = document.querySelector('#progress-bar');
const overviewDialogNode = document.querySelector('#overview-dialog');
const overviewListNode = document.querySelector('#overview-list');
const overviewButtonNode = document.querySelector('#overview-button');
const closeOverviewNode = document.querySelector('.close-overview');
const copyButtonNode = document.querySelector('#copy-command');
const toastNode = document.querySelector('#toast');

if (
  !(navNode instanceof HTMLOListElement) ||
  !(progressLabelNode instanceof HTMLElement) ||
  !(progressBarNode instanceof HTMLElement) ||
  !(overviewDialogNode instanceof HTMLDialogElement) ||
  !(overviewListNode instanceof HTMLOListElement) ||
  !(overviewButtonNode instanceof HTMLButtonElement) ||
  !(closeOverviewNode instanceof HTMLButtonElement) ||
  !(copyButtonNode instanceof HTMLButtonElement) ||
  !(toastNode instanceof HTMLElement)
) {
  throw new Error('Presentation controls could not be initialized.');
}

const nav = navNode;
const progressLabel = progressLabelNode;
const progressBar = progressBarNode;
const overviewDialog = overviewDialogNode;
const overviewList = overviewListNode;
const overviewButton = overviewButtonNode;
const closeOverview = closeOverviewNode;
const copyButton = copyButtonNode;
const toast = toastNode;

/** @type {Record<number, {name: string, body: string, requirements: string[]}>} */
const levelContent = {
  0: {
    name: 'Unharnessed',
    body: 'Cada sessão começa quase do zero. O agente depende da memória da conversa e da revisão humana.',
    requirements: ['Ponto de partida', 'Próximo: AGENTS.md'],
  },
  1: {
    name: 'Documented',
    body: 'Um arquivo de contexto substantivo explica projeto, comandos e limites para toda nova sessão.',
    requirements: ['Context ≥ 40%'],
  },
  2: {
    name: 'Guided',
    body: 'Regras com escopo e procedimentos reutilizáveis ajudam o agente a repetir os caminhos corretos.',
    requirements: ['Context ≥ 60%', 'Skills ou Hooks ≥ 30%', 'Hygiene ≥ 50%'],
  },
  3: {
    name: 'Sensing',
    body: 'Testes, linter, checagem de tipos e CI permitem que o agente comprove a própria mudança com ferramentas determinísticas.',
    requirements: ['Sensors ≥ 60%', 'CI ≥ 50%'],
  },
  4: {
    name: 'Self-correcting',
    body: 'Hooks fecham o loop: bloqueiam ações perigosas e devolvem feedback dentro do ciclo do agente.',
    requirements: ['Hooks ≥ 70%', 'Total ≥ 80%'],
  },
};

/** @type {Record<string, {index: string, title: string, body: string, path: string}>} */
const dimensionContent = {
  context: {
    index: '01',
    title: 'Context & Guides',
    body: 'O que o agente precisa saber antes de começar: arquitetura, comandos e limites.',
    path: 'AGENTS.md',
  },
  skills: {
    index: '02',
    title: 'Skills & Commands',
    body: 'Procedimentos que transformam conhecimento repetível em um caminho acionável.',
    path: '.agents/skills/rehearse-demo/SKILL.md',
  },
  hooks: {
    index: '03',
    title: 'Hooks & Guardrails',
    body: 'Controles executados pelo ambiente para observar ou bloquear ações do agente.',
    path: 'próximo passo para L4',
  },
  sensors: {
    index: '04',
    title: 'Sensors & Feedback',
    body: 'Testes, lint, tipos e build convertem qualidade em sinais rápidos e objetivos.',
    path: 'npm run check',
  },
  ci: {
    index: '05',
    title: 'CI Feedback',
    body: 'Os mesmos sensores são repetidos fora da máquina local em cada mudança.',
    path: '.github/workflows/ci.yml',
  },
  hygiene: {
    index: '06',
    title: 'Hygiene & Safety',
    body: 'Lockfiles, licença e proteção de segredos mantêm o ambiente reproduzível e seguro.',
    path: '.gitignore',
  },
};

let activeIndex = 0;

for (const [index, slide] of slides.entries()) {
  const title = slide.dataset.title ?? `Slide ${index + 1}`;
  const navItem = document.createElement('li');
  navItem.innerHTML = `<a href="#${slide.id}" aria-label="${String(index + 1).padStart(2, '0')}: ${title}"><span>${String(index + 1).padStart(2, '0')}</span><i></i></a>`;
  nav.append(navItem);

  const overviewItem = document.createElement('li');
  overviewItem.innerHTML = `<a href="#${slide.id}"><span>${String(index).padStart(2, '0')}</span><strong>${title}</strong></a>`;
  overviewItem.querySelector('a')?.addEventListener('click', () => overviewDialog.close());
  overviewList.append(overviewItem);
}

const navLinks = [...nav.querySelectorAll('a')];

/** @param {number} index */
function updateActiveSlide(index) {
  activeIndex = index;
  progressLabel.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  progressBar.style.transform = `scaleX(${(index + 1) / slides.length})`;
  for (const [linkIndex, link] of navLinks.entries()) {
    link.toggleAttribute('aria-current', linkIndex === index);
  }
}

const slideObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible || !(visible.target instanceof HTMLElement)) return;
    const index = slides.indexOf(visible.target);
    if (index >= 0) updateActiveSlide(index);
    visible.target.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
  },
  { threshold: [0.35, 0.6] },
);

slides.forEach((slide) => slideObserver.observe(slide));

/** @param {number} offset */
function navigateBy(offset) {
  const target = Math.min(Math.max(activeIndex + offset, 0), slides.length - 1);
  slides[target]?.scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('keydown', (event) => {
  if (overviewDialog.open) return;
  if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(event.key)) {
    event.preventDefault();
    navigateBy(1);
  }
  if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key)) {
    event.preventDefault();
    navigateBy(-1);
  }
  if (event.key === 'Home') {
    event.preventDefault();
    slides[0]?.scrollIntoView({ behavior: 'smooth' });
  }
  if (event.key === 'End') {
    event.preventDefault();
    slides.at(-1)?.scrollIntoView({ behavior: 'smooth' });
  }
});

overviewButton.addEventListener('click', () => overviewDialog.showModal());
closeOverview.addEventListener('click', () => overviewDialog.close());
overviewDialog.addEventListener('click', (event) => {
  if (event.target === overviewDialog) overviewDialog.close();
});

document.querySelectorAll('.level-stop').forEach((button) => {
  button.addEventListener('click', () => {
    if (!(button instanceof HTMLButtonElement)) return;
    const level = Number(button.dataset.level);
    const content = levelContent[level];
    const explainer = document.querySelector('#level-explainer');
    if (!content || !(explainer instanceof HTMLElement)) return;
    document.querySelectorAll('.level-stop').forEach((item) => {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    explainer.innerHTML = `
      <span class="big-level">L${level}</span>
      <div><h3>${content.name}</h3><p>${content.body}</p></div>
      <div class="level-requirement"><span>Para chegar aqui</span>
        ${content.requirements.map((requirement) => `<strong>${requirement}</strong>`).join('')}
      </div>`;
  });
});

document.querySelectorAll('.dimension-line').forEach((button) => {
  button.addEventListener('click', () => {
    if (!(button instanceof HTMLButtonElement)) return;
    const key = button.dataset.dimension;
    const content = key ? dimensionContent[key] : undefined;
    const detail = document.querySelector('#dimension-detail');
    if (!content || !(detail instanceof HTMLElement)) return;
    document.querySelectorAll('.dimension-line').forEach((item) => {
      item.classList.toggle('active', item === button);
    });
    detail.innerHTML = `
      <p class="detail-label">Linha ${content.index}</p>
      <h3>${content.title}</h3>
      <p>${content.body}</p>
      <div><span>Exemplo neste repositório</span><code>${content.path}</code></div>`;
  });
});

copyButton.addEventListener('click', async () => {
  const command = copyButton.dataset.command ?? 'npm run scan';
  try {
    await navigator.clipboard.writeText(command);
    toast.textContent = 'Comando copiado.';
  } catch {
    toast.textContent = command;
  }
  toast.classList.add('is-visible');
  window.setTimeout(() => toast.classList.remove('is-visible'), 1800);
});

updateActiveSlide(0);
