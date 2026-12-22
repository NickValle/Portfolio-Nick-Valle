/* ============================================================
   PORTFÓLIO · NICOLE VALE GURGEL
   Dados do portfólio, interações do desktop e janelas.
   ============================================================ */

/* ============================================================
   0. CONFIGURAÇÃO RÁPIDA
   ============================================================ */

const EMAIL = "contato.nicolevalegurgel@gmail.com";
const PHONE = "(85) 99830-7979";
const WHATSAPP = "https://wa.me/5585998307979";

/* ✏️ Os 3 currículos em PDF ficam na pasta "curriculos/". */
const CURRICULOS = [
  {
    num: "01",
    titulo: "Currículo 01 · Desenvolvimento Front-End Júnior",
    desc: "Interfaces responsivas com React, TypeScript, Tailwind CSS, HTML5 e CSS3, do protótipo no Figma ao deploy.",
    arquivo: "curriculos/curriculo-frontend.pdf",
    tone: "rose"
  },
  {
    num: "02",
    titulo: "Currículo 02 · Desenvolvimento Full Stack Júnior",
    desc: "Do front ao banco: React, Node.js, APIs REST, SQL, Firebase, Supabase e integração de sistemas.",
    arquivo: "curriculos/curriculo-fullstack.pdf",
    tone: "wine"
  },
  {
    num: "03",
    titulo: "Currículo 03 · Desenvolvimento Back-End Júnior",
    desc: "APIs REST, Node.js, autenticação, bancos de dados e integração entre serviços.",
    arquivo: "curriculos/curriculo-backend.pdf",
    tone: "gold"
  }
];

/* ============================================================
   1. ÍCONES (SVG inline, sem dependências externas)
   ============================================================ */
const ICONS = {
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>`,
  behance: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><text x="12" y="16.6" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="800">Bē</text></svg>`,
  discord: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.07.04c-.21.37-.45.86-.61 1.25a18.3 18.3 0 0 0-5.49 0c-.16-.4-.4-.88-.62-1.25a.08.08 0 0 0-.08-.04c-1.7.3-3.35.8-4.88 1.52a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06c0 .02.01.04.03.06a19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1 0-.12c.12-.1.25-.2.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.3a.08.08 0 0 1 0 .12c-.6.34-1.22.65-1.88.9a.08.08 0 0 0-.04.1c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .09.02 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z"/></svg>`,
  gmail: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 5.46v13.9c0 .9-.73 1.64-1.64 1.64h-3.81V11.7L12 16.62 5.45 11.7v9.3H1.64C.73 21 0 20.27 0 19.36V5.46c0-2.02 2.31-3.18 3.93-1.96l1.52 1.14L12 9.55l6.55-4.91 1.52-1.14C21.69 2.28 24 3.43 24 5.46z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`
};

/* ============================================================
   2. DADOS DO PORTFÓLIO
   ============================================================ */
const PROJECTS = [
  {
    id: "nosdois",
    name: "Nós Dois",
    sub: "Plataforma para casais",
    cats: ["destaque", "produto"],
    badge: "★ Destaque",
    badgeHot: true,
    desc: "Do pedido ao “sim”: plataforma para casais organizarem o casamento com contagem regressiva ao vivo compartilhável, lista de presentes personalizada, gestão de convidados com confirmações e site do casal personalizável (história, cores, frase). Planos com pagamento via Pix e cartão.",
    tags: ["Web App", "Produto digital", "UI/UX"],
    img: "img/projetos/nosdois.png",
    cover: "N2",
    live: "https://lp.nosdois.app"
  },
  {
    id: "gerador",
    name: "Gerador de Orçamentos",
    sub: "PDFs profissionais em um clique",
    cats: ["destaque", "produto", "frontend"],
    badge: "★ Destaque",
    badgeHot: true,
    desc: "Gerador de orçamentos em PDF feito para a JM Cobertas, empresa do meu pai: formulário completo (dados do orçamento, cliente, serviço, valores, acréscimo e desconto) e exportação do documento formatado com jsPDF. A ideia é expandir para outras empresas e prestadores de serviço.",
    tags: ["JavaScript", "HTML5", "CSS3", "jsPDF", "Vercel"],
    img: "img/projetos/shot-gerador.png",
    cover: "R$",
    live: "https://gerador-orcamentos-eta.vercel.app",
    repo: "https://github.com/NickValle/Gerador-Orcamentos"
  },
  {
    id: "pixelin",
    name: "Pixelin",
    sub: "Monitor de ciclo menstrual · app",
    cats: ["destaque", "fullstack", "produto"],
    badge: "★ Destaque",
    badgeHot: true,
    desc: "App de acompanhamento do ciclo menstrual com estética pixel art: previsões de menstruação, período fértil e ovulação, calendário interativo, registro diário de humor, fluxo e sintomas, lembretes, modo parceiro e insights, com 4 temas, modo escuro e dados salvos no aparelho.",
    tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Supabase", "date-fns"],
    img: "img/projetos/shot-pixelin.png",
    cover: "Px",
    live: "https://pixelin.vercel.app",
    repo: "https://github.com/NickValle/Pixelin-monitor-cycle"
  },
  {
    id: "bardou",
    name: "Bardou",
    sub: "IA que identifica aves",
    cats: ["destaque", "fullstack"],
    badge: "★ Destaque",
    badgeHot: true,
    desc: "“Que passarinho é esse?” Plataforma que identifica aves por fotografia com inteligência artificial, começando pela biodiversidade do Nordeste: sugestões com nível de confiança, catálogo de espécies, fichas completas, busca com filtros, favoritos, histórico, diário de observações e mapa de distribuição.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Prisma", "PostgreSQL", "Supabase", "API de IA"],
    img: "img/projetos/bardoupage.png",
    cover: "🐦",
    repo: "https://github.com/NickValle/Bardou"
  },
  {
    id: "nanamo",
    name: "NanaMô Crochê",
    sub: "Site para marca de amigurumis",
    cats: ["destaque", "frontend"],
    badge: "★ Destaque",
    badgeHot: true,
    wide: true,
    desc: "Site cheio de personalidade para uma marca de amigurumis feitos à mão: identidade visual própria (gatinho mago, grid e tipografia serifada), catálogo de modelos personalizáveis, diferenciais, processo e chamada para encomendas.",
    tags: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Boxicons"],
    img: "img/projetos/shot-nanamo.png",
    cover: "Nô",
    live: "https://nanamocroche.vercel.app",
    repo: "https://github.com/NickValle/NanaMo-Croche"
  }
];

const STACKS = [
  {
    group: "Front-End", icon: "🎨",
    items: [
      { n: "HTML5", m: "HT", c: "#e34f26", d: "Semântico & acessível" },
      { n: "CSS3", m: "CS", c: "#1572b6", d: "Layouts & animações" },
      { n: "JavaScript", m: "JS", c: "#f7df1e", tc: "#1a1a1a", d: "ES6+ · vanilla" },
      { n: "TypeScript", m: "TS", c: "#3178c6", d: "Tipagem estática" },
      { n: "React", m: "Re", c: "#20232a", tc: "#61dafb", d: "React 19 · hooks" },
      { n: "React Router", m: "RR", c: "#ca4245", d: "Navegação SPA" },
      { n: "Next.js", m: "N", c: "#111111", d: "App Router · SSR" },
      { n: "Vue.js", m: "Vu", c: "#42b883", d: "Componentes" },
      { n: "Tailwind CSS", m: "Tw", c: "#06b6d4", d: "v4 · utility-first" },
      { n: "Vite", m: "Vi", c: "#646cff", d: "Build rápido" },
      { n: "Design Responsivo", m: "Rp", c: "#be123c", d: "Mobile-first" }
    ]
  },
  {
    group: "Back-End & Dados", icon: "🗄️",
    items: [
      { n: "Node.js", m: "No", c: "#3c873a", d: "APIs & scripts" },
      { n: "Express", m: "Ex", c: "#444444", d: "APIs REST (conhecimentos)" },
      { n: "APIs REST", m: "{}", c: "#8f1d32", d: "Integração & consumo" },
      { n: "HTTP & JSON", m: "HJ", c: "#475569", d: "Integração de dados" },
      { n: "OAuth", m: "OA", c: "#1f2937", d: "Autenticação" },
      { n: "Prisma ORM", m: "Pr", c: "#2d3748", d: "Modelagem & queries" },
      { n: "PostgreSQL", m: "Pg", c: "#336791", d: "Banco relacional" },
      { n: "Supabase", m: "Sb", c: "#3ecf8e", tc: "#0b2a1d", d: "Auth · DB · storage" },
      { n: "Firebase", m: "Fb", c: "#ffca28", tc: "#3b2f00", d: "Realtime & auth" },
      { n: "SQL", m: "SQ", c: "#00758f", d: "Consultas & joins" },
      { n: "MongoDB", m: "Mg", c: "#47a248", d: "NoSQL (conhecimentos)" },
      { n: "Spring Boot", m: "SB", c: "#6db33f", d: "APIs em Java (conhecimentos)" }
    ]
  },
  {
    group: "Linguagens & Automação", icon: "⚙️",
    items: [
      { n: "Python", m: "Py", c: "#3776ab", d: "Scripts & automação (básico)" },
      { n: "Java", m: "Ja", c: "#e76f00", d: "POO & desafios (básico)" },
      { n: "Lua", m: "Lu", c: "#1e3a8a", d: "Scripting" },
      { n: "C# / .NET", m: "C#", c: "#512bd4", d: "Fundamentos" },
      { n: "Automação", m: "Au", c: "#0f766e", d: "Rotinas com Python" },
      { n: "IA generativa & LLMs", m: "IA", c: "#7c3aed", d: "Apoio ao desenvolvimento" }
    ]
  },
  {
    group: "Design & Produto", icon: "✏️",
    items: [
      { n: "Figma", m: "Fg", c: "#a259ff", d: "Protótipos & UI" },
      { n: "UI/UX", m: "UX", c: "#db2777", d: "Hierarquia & fluxo" },
      { n: "Prototipação", m: "Pt", c: "#e11d48", d: "Do wireframe ao app" },
      { n: "Identidade Visual", m: "Id", c: "#7c3aed", d: "Marcas & peças" },
      { n: "Representação 3D", m: "3D", c: "#b45309", d: "Modelagem & renders" },
      { n: "Design de Interiores", m: "Ar", c: "#92400e", d: "Projetos & moodboards" }
    ]
  },
  {
    group: "Ferramentas", icon: "🧰",
    items: [
      { n: "Git", m: "Gi", c: "#f05032", d: "Versionamento" },
      { n: "GitHub", m: "Gh", c: "#24292f", d: "Repositórios & Pages" },
      { n: "VS Code", m: "VS", c: "#007acc", d: "Editor & extensões" },
      { n: "Docker", m: "Do", c: "#2496ed", d: "Containers (básico)" },
      { n: "Cypress", m: "Cy", c: "#17202c", d: "Testes E2E" },
      { n: "Trello", m: "Tr", c: "#0079bf", d: "Organização" },
      { n: "Clean Code", m: "CC", c: "#0f766e", d: "Boas práticas" },
      { n: "Vercel", m: "▲", c: "#000000", d: "Deploy & previews" },
      { n: "Netlify", m: "Ne", c: "#00c7b7", tc: "#08312e", d: "Deploy estático" },
      { n: "Notion", m: "No", c: "#191919", d: "Organização" },
      { n: "ESLint", m: "Es", c: "#4b32c3", d: "Qualidade de código" },
      { n: "jsPDF", m: "js", c: "#e11d48", d: "Relatórios em PDF" }
    ]
  }
];

const TIMELINE = [
  {
    date: "2026 · Atual",
    title: "Desenvolvedora Full Stack · Projetos autorais",
    desc: "Do produto ao deploy: Pixelin (React + Supabase), Bardou (Next.js + IA) e Nós Dois: arquitetura, banco de dados, integração com APIs e uma UI caprichada.",
    tags: ["React", "Next.js", "TypeScript", "Supabase", "Prisma", "PostgreSQL"]
  },
  {
    date: "2024 · Atual",
    title: "Desenvolvedora Front-End · Freelas & projetos",
    desc: "Sites e landing pages para marcas e negócios locais, do layout ao deploy, além de ferramentas sob medida como o Gerador de Orçamentos.",
    tags: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Vercel"]
  },
  {
    date: "2024 · Atual",
    title: "Formação complementar em desenvolvimento · DIO",
    desc: "Bootcamp XP Inc. Full Stack Developer (127h) e formações React Developer (34h), Node.js Fundamentals (30h) e UI/UX Designer (30h), da DIO, somando front-end, back-end e design de interfaces.",
    tags: ["React", "Node.js", "Full Stack", "UI/UX"]
  },
  {
    date: "2021 · Atual",
    title: "Design gráfico, interiores & representação visual",
    desc: "Projetos autorais no Studio nic. (Behance): design de interiores, moodboards, modelagem 3D, representação gráfica e identidade visual, a base do meu olhar para UI/UX.",
    tags: ["Figma", "3D", "Identidade visual", "UI/UX"]
  }
];

const CERTIFICADOS = [
  {
    t: "XP Inc. Full Stack Developer",
    org: "DIO · Bootcamp",
    horas: "127h",
    tag: "Bootcamp",
    d: "Bootcamp Full Stack com foco em .NET e React, em parceria com a XP Inc.",
    img: "img/certificados/xp-fullstack.webp"
  },
  {
    t: "React Developer",
    org: "DIO · Formação online",
    horas: "34h",
    tag: "Front-End",
    img: "img/certificados/react-developer.webp"
  },
  {
    t: "Node.js Fundamentals",
    org: "DIO · Formação online",
    horas: "30h",
    tag: "Back-End",
    img: "img/certificados/nodejs-fundamentals.webp"
  },
  {
    t: "UI/UX Designer",
    org: "DIO · Formação online",
    horas: "30h",
    tag: "Design",
    img: "img/certificados/uiux-designer.webp"
  }
];

const SOCIALS = [
  {
    key: "linkedin", name: "LinkedIn", handle: "/in/nicole-aparecida-do-valle-gurgel",
    blurb: "Vamos nos conectar: rede profissional", brand: "#0a66c2",
    url: "https://www.linkedin.com/in/nicole-aparecida-do-valle-gurgel/"
  },
  {
    key: "github", name: "GitHub", handle: "@NickValle",
    blurb: "Código, projetos e experimentos", brand: "#24292f",
    url: "https://github.com/NickValle"
  },
  {
    key: "instagram", name: "Instagram", handle: "@nicole.valleg",
    blurb: "Arte, rotina e bastidores",
    brand: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", tint: "#dc2743",
    url: "https://www.instagram.com/nicole.valleg/"
  },
  {
    key: "behance", name: "Behance", handle: "@nicole_creatio",
    blurb: "Studio nic. · design, interiores & 3D", brand: "#1769ff",
    url: "https://www.behance.net/nicole_creatio"
  },
  {
    key: "discord", name: "Discord", handle: "Perfil: 930300904584925264",
    blurb: "Bora trocar ideia no direct 💬", brand: "#5865f2", wide: true,
    url: "https://discord.com/users/930300904584925264"
  }
];

const SHOWCASE = [
  { title: "Nós Dois", tag: "Produto digital", caption: "Plataforma para casais organizarem o casamento", url: "lp.nosdois.app", img: "./img/projetos/nosdois.png" },
  { title: "Gerador de Orçamentos", tag: "Ferramenta", caption: "Orçamentos profissionais em PDF com jsPDF", url: "gerador-orcamentos-eta.vercel.app", img: "./img/projetos/shot-gerador.png" },
  { title: "Pixelin", tag: "Full Stack · Produto", caption: "Monitor de ciclo menstrual em pixel art", url: "pixelin.vercel.app", img: "./img/projetos/shot-pixelin.png" },
  { title: "Bardou", tag: "Full Stack · IA", caption: "IA que identifica aves por fotografia", url: "github.com/NickValle/Bardou", img: "./img/projetos/bardoupage.png" },
  { title: "NanaMô Crochê", tag: "Front-End", caption: "Site para marca de amigurumis feitos à mão", url: "nanamocroche.vercel.app", img: "./img/projetos/shot-nanamo.png" }
];

const ROLES = ["Desenvolvedora Full Stack", "Front-End & UI/UX", "Back-End & APIs", "Designer de Interfaces"];

/* ============================================================
   3. HELPERS
   ============================================================ */
const $ = (id) => document.getElementById(id);
let topZ = 910;

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function storeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function storeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
function storeDel(k) { try { localStorage.removeItem(k); } catch (e) { } }
function sessGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
function sessSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } }
function sessDel(k) { try { sessionStorage.removeItem(k); } catch (e) { } }

let toastTimer = null;
function showToast(msg, dur = 2400) {
  const t = $("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), dur);
}

/* ============================================================
   4. INTRODUÇÃO
   ============================================================ */
let introOpen = true;
let roleIdx = 0, charIdx = 0, deletingRole = false, roleTimer = null;

function startRoleTyper() {
  clearTimeout(roleTimer);
  roleIdx = 0; charIdx = 0; deletingRole = false;
  const el = $("introRole");
  if (el) el.textContent = "";
  tickRole();
}

function tickRole() {
  const el = $("introRole");
  if (!el || !introOpen) return;
  const word = ROLES[roleIdx];
  if (!deletingRole) {
    charIdx++;
    el.textContent = word.slice(0, charIdx);
    if (charIdx >= word.length) {
      deletingRole = true;
      roleTimer = setTimeout(tickRole, 2000);
      return;
    }
    roleTimer = setTimeout(tickRole, 58);
  } else {
    charIdx--;
    el.textContent = word.slice(0, charIdx);
    if (charIdx <= 0) {
      deletingRole = false;
      roleIdx = (roleIdx + 1) % ROLES.length;
      roleTimer = setTimeout(tickRole, 280);
      return;
    }
    roleTimer = setTimeout(tickRole, 26);
  }
}

function hashToWin(hash) {
  const map = {
    "#sobre": "winSobre", "#experiencia": "winSobre", "#certificados": "winSobre",
    "#projetos": "winProjetos", "#stacks": "winStacks",
    "#curriculo": "winCurriculo", "#curriculos": "winCurriculo", "#contato": "winContato"
  };
  return map[(hash || "").toLowerCase()] || null;
}

function hashToPane(hash) {
  const h = (hash || "").toLowerCase();
  if (h === "#experiencia") return "paneExp";
  if (h === "#certificados") return "paneCert";
  return null;
}

function enterDesktop(instant) {
  if (!introOpen) return;
  introOpen = false;
  clearTimeout(roleTimer);
  sessSet("nv_entered", "1");
  document.body.classList.add("entered");

  const intro = $("intro");
  if (instant) {
    intro.style.display = "none";
  } else {
    intro.classList.add("leaving");
    playSound("open");
    setTimeout(() => { intro.style.display = "none"; }, 740);
  }

  const target = hashToWin(location.hash);
  if (target) {
    setTimeout(() => {
      openWin(target);
      const pane = hashToPane(location.hash);
      if (pane) switchTabByName(pane);
    }, instant ? 80 : 680);
  } else if (!instant) {
    setTimeout(() => showToast("Dica: explore as pastas no Dock, arraste os widgets ou aperte Ctrl + K (ou Cmd + K no Mac) ✨", 5200), 950);
  }
}

function replayIntro() {
  closeAllDropdowns();
  const intro = $("intro");
  intro.style.display = "flex";
  intro.classList.remove("leaving");
  introOpen = true;
  document.body.classList.remove("entered");
  sessDel("nv_entered");

  // recria o conteúdo interno para reiniciar as animações de entrada
  const inner = intro.querySelector(".intro-inner");
  if (inner) {
    const clone = inner.cloneNode(true);
    inner.replaceWith(clone);
  }
  const hint = intro.querySelector(".intro-hint");
  if (hint) { hint.style.animation = "none"; void hint.offsetWidth; hint.style.animation = ""; }

  setTimeout(startRoleTyper, 1300);
}

function handleIntroOnLoad() {
  const skip = sessGet("nv_entered") === "1" || location.hash === "#desktop" || !!hashToWin(location.hash);
  if (skip) {
    enterDesktop(true);
  } else {
    setTimeout(startRoleTyper, 1500);
  }
}

/* ============================================================
   5. EFEITOS DE FUNDO (pétalas + brilho do cursor)
   ============================================================ */
function spawnPetals() {
  const wrap = $("petals");
  if (!wrap) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const count = window.innerWidth < 700 ? 8 : 16;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    const size = 7 + Math.random() * 9;
    p.style.width = size + "px";
    p.style.height = (size * 0.82) + "px";
    p.style.left = (Math.random() * 100) + "vw";
    p.style.animationDuration = (11 + Math.random() * 12) + "s";
    p.style.animationDelay = (-Math.random() * 22) + "s";
    p.style.setProperty("--sway", (Math.random() * 150 - 75) + "px");
    wrap.appendChild(p);
  }
}

let glowRaf = null, glowX = 0, glowY = 0;
document.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  glowX = e.clientX; glowY = e.clientY;
  if (!glowRaf) {
    glowRaf = requestAnimationFrame(() => {
      glowRaf = null;
      const g = $("cursorGlow");
      if (g) g.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
    });
  }
});

/* ============================================================
   6. WIDGETS ARRASTÁVEIS (com posições salvas)
   ============================================================ */
function canDrag() {
  return window.innerWidth > 900 && !window.matchMedia("(pointer: coarse)").matches;
}

function saveWidgetPositions(els) {
  const out = {};
  els.forEach((el) => { if (el.dataset.offset) out[el.dataset.dragId] = JSON.parse(el.dataset.offset); });
  storeSet("nv_widget_pos", JSON.stringify(out));
}

function initDraggableWidgets() {
  const els = Array.from(document.querySelectorAll(".draggable:not(.draggable-win)"));
  let saved = {};
  try { saved = JSON.parse(storeGet("nv_widget_pos") || "{}"); } catch (e) { saved = {}; }

  els.forEach((el, idx) => {
    el.dataset.dragId = "w" + idx;
    if (saved[el.dataset.dragId] && canDrag()) {
      const p = saved[el.dataset.dragId];
      el.dataset.offset = JSON.stringify(p);
      el.style.transform = `translate(${p.x}px, ${p.y}px)`;
    }

    let dragging = false, startX = 0, startY = 0, tx = 0, ty = 0;
    let downX = 0, downY = 0, moved = false;

    el.addEventListener("pointerdown", (e) => {
      if (!canDrag()) return;
      if (e.button && e.button !== 0) return;
      if (e.target.closest("button, input, textarea, select, a, iframe, .cal-num")) return;

      dragging = true;
      moved = false;
      downX = e.clientX;
      downY = e.clientY;
      topZ++;
      el.style.zIndex = topZ;

      const cur = el.dataset.offset ? JSON.parse(el.dataset.offset) : { x: 0, y: 0 };
      tx = cur.x; ty = cur.y;
      startX = e.clientX - tx;
      startY = e.clientY - ty;

      el.classList.add("is-dragging");
      try { el.setPointerCapture(e.pointerId); } catch (err) { }
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      if (!moved && (Math.abs(e.clientX - downX) > 5 || Math.abs(e.clientY - downY) > 5)) moved = true;
      tx = e.clientX - startX;
      ty = e.clientY - startY;
      el.style.transform = `translate(${tx}px, ${ty}px)`;
    });

    const stopDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      if (moved && el.classList.contains("showcase-widget")) {
        showcaseJustDragged = true;
        setTimeout(() => { showcaseJustDragged = false; }, 150);
      }
      el.dataset.offset = JSON.stringify({ x: tx, y: ty });
      el.classList.remove("is-dragging");
      try { el.releasePointerCapture(e.pointerId); } catch (err) { }
      saveWidgetPositions(els);
    };

    el.addEventListener("pointerup", stopDrag);
    el.addEventListener("pointercancel", stopDrag);
  });
}

function resetAllPositions() {
  document.querySelectorAll(".draggable:not(.draggable-win)").forEach((el) => {
    el.style.transform = "";
    el.style.zIndex = "";
    delete el.dataset.offset;
  });
  storeDel("nv_widget_pos");
  showToast("Layout restaurado! ✨");
}

/* ============================================================
   7. JANELAS (abrir, fechar, maximizar, arrastar)
   ============================================================ */
function syncDockState() {
  document.querySelectorAll(".dock-item[data-win]").forEach((d) => {
    const w = $(d.dataset.win);
    d.classList.toggle("active", !!(w && w.classList.contains("open")));
  });
}

function bounceDockItem(winId) {
  const item = document.querySelector(`.dock-item[data-win="${winId}"]`);
  if (!item) return;
  item.classList.remove("bouncing");
  void item.offsetWidth;
  item.classList.add("bouncing");
  setTimeout(() => item.classList.remove("bouncing"), 560);
}

function openWin(id) {
  const el = $(id);
  if (!el) return;
  topZ++;
  el.style.zIndex = topZ;
  el.classList.add("open");
  playSound("open");
  bounceDockItem(id);
  syncDockState();
}

function closeWin(id) {
  const el = $(id);
  if (!el) return;
  el.classList.remove("open", "maximized");
  el.style.transform = "";
  delete el.dataset.offset;
  playSound("close");
  syncDockState();
}

function toggleMax(id) {
  const el = $(id);
  if (!el) return;
  el.classList.toggle("maximized");
  el.style.transform = "";
  delete el.dataset.offset;
}

function initWindowDragging() {
  document.querySelectorAll(".draggable-win").forEach((win) => {
    const bar = win.querySelector(".title-bar");
    if (!bar) return;

    let dragging = false, startX = 0, startY = 0, tx = 0, ty = 0;

    win.addEventListener("pointerdown", () => {
      if (!win.classList.contains("open")) return;
      topZ++;
      win.style.zIndex = topZ;
    }, true);

    bar.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      if (e.button && e.button !== 0) return;

      dragging = true;
      const cur = win.dataset.offset ? JSON.parse(win.dataset.offset) : { x: 0, y: 0 };
      tx = cur.x; ty = cur.y;
      startX = e.clientX - tx;
      startY = e.clientY - ty;

      win.classList.add("is-dragging");
      try { bar.setPointerCapture(e.pointerId); } catch (err) { }
    });

    bar.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      tx = e.clientX - startX;
      ty = e.clientY - startY;
      win.style.transform = `translate(${tx}px, ${ty}px)`;
    });

    const stop = (e) => {
      if (!dragging) return;
      dragging = false;
      win.dataset.offset = JSON.stringify({ x: tx, y: ty });
      win.classList.remove("is-dragging");
      try { bar.releasePointerCapture(e.pointerId); } catch (err) { }
    };

    bar.addEventListener("pointerup", stop);
    bar.addEventListener("pointercancel", stop);
    bar.addEventListener("dblclick", (e) => {
      if (e.target.closest("button")) return;
      toggleMax(win.id);
    });
  });
}

function switchInnerTab(btn, paneId) {
  const modal = btn.closest(".modal-body");
  if (!modal) return;
  modal.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  modal.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  const pane = modal.querySelector("#" + paneId);
  if (pane) pane.classList.add("active");
}

function switchTabByName(paneId) {
  const pane = $(paneId);
  if (!pane) return;
  const modal = pane.closest(".modal-body");
  if (!modal) return;
  const btn = Array.from(modal.querySelectorAll(".tab-btn")).find((b) => (b.getAttribute("onclick") || "").includes(paneId));
  if (btn) switchInnerTab(btn, paneId);
}

/* ============================================================
   8. RELÓGIO, POMODORO E CALENDÁRIO
   ============================================================ */
let is24h = true;
let pomoInterval = null, pomoSeconds = 25 * 60;

function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, "0");
  let suffix = "";
  if (!is24h) { suffix = h >= 12 ? " PM" : " AM"; h = h % 12 || 12; }
  const hh = String(h).padStart(2, "0");
  if (!pomoInterval) $("bigClock").textContent = `${hh}:${m}`;
  const dateStr = now.toLocaleDateString("pt-BR", { weekday: "short", day: "numeric", month: "short" }).replace(/\./g, "");
  $("bigDate").textContent = `${dateStr} ✦`;
  $("navDateClock").textContent = `${dateStr}  ${hh}:${m}${suffix}`;
}

function toggleClockFormat() {
  is24h = !is24h;
  updateClock();
  showToast(is24h ? "Relógio: formato 24h" : "Relógio: formato 12h");
}

function togglePomodoro() {
  const btn = $("pomoBtn");
  if (pomoInterval) {
    clearInterval(pomoInterval);
    pomoInterval = null;
    btn.textContent = "⏱ 25m";
    btn.classList.remove("running");
    updateClock();
    showToast("Pomodoro pausado");
    return;
  }
  pomoSeconds = 25 * 60;
  btn.textContent = "⏹ Parar";
  btn.classList.add("running");
  showToast("Pomodoro iniciado (25 min) 🍅");
  const tick = () => {
    const mm = String(Math.floor(pomoSeconds / 60)).padStart(2, "0");
    const ss = String(pomoSeconds % 60).padStart(2, "0");
    $("bigClock").textContent = `${mm}:${ss}`;
    if (pomoSeconds <= 0) {
      clearInterval(pomoInterval);
      pomoInterval = null;
      btn.textContent = "⏱ 25m";
      btn.classList.remove("running");
      updateClock();
      showToast("Pomodoro concluído! ✨");
      playSound("open");
      return;
    }
    pomoSeconds--;
  };
  tick();
  pomoInterval = setInterval(tick, 1000);
}

let calEvents = {};
try { calEvents = JSON.parse(storeGet("cherry_cal_events") || "{}"); } catch (e) { calEvents = {}; }

const MONTHS_PT = ["JANEIRO", "FEVEREIRO", "MARÇO", "ABRIL", "MAIO", "JUNHO", "JULHO", "AGOSTO", "SETEMBRO", "OUTUBRO", "NOVEMBRO", "DEZEMBRO"];

function buildCalendar() {
  const now = new Date();
  const y = now.getFullYear(), mo = now.getMonth(), today = now.getDate();
  $("calMonth").textContent = `${MONTHS_PT[mo]} ${y}`;

  const grid = $("calGrid");
  let html = ["S", "T", "Q", "Q", "S", "S", "D"].map((d) => `<div class="cal-day-name">${d}</div>`).join("");
  const first = (new Date(y, mo, 1).getDay() + 6) % 7;
  const total = new Date(y, mo + 1, 0).getDate();
  for (let i = 0; i < first; i++) html += `<div></div>`;
  for (let d = 1; d <= total; d++) {
    const key = `${y}-${mo}-${d}`;
    const has = calEvents[key] ? "has-event" : "";
    const isT = d === today ? "cal-today" : "";
    const note = esc(calEvents[key] || "Clique para anotar");
    html += `<div class="cal-num ${isT} ${has}" onclick="editCalDay('${key}', ${d})" title="${note}">${d}</div>`;
  }
  grid.innerHTML = html;
}

function editCalDay(key, day) {
  const txt = prompt(`Anotação para o dia ${day}:`, calEvents[key] || "");
  if (txt === null) return;
  if (txt.trim()) calEvents[key] = txt.trim(); else delete calEvents[key];
  storeSet("cherry_cal_events", JSON.stringify(calEvents));
  buildCalendar();
  if (txt.trim()) showToast(`Anotação salva para o dia ${day} 📝`);
}

/* ============================================================
   9. CLIMA AO VIVO (Open-Meteo · Caucaia, CE)
   ============================================================ */
let currentTempC = 29, isCelsius = true;
const WMO = {
  0: ["☀️", "Céu limpo"], 1: ["🌤️", "Quase limpo"], 2: ["⛅", "Parcial. nublado"], 3: ["☁️", "Nublado"],
  45: ["🌫️", "Neblina"], 48: ["🌫️", "Neblina"], 51: ["🌦️", "Garoa"], 53: ["🌦️", "Garoa"], 55: ["🌦️", "Garoa"],
  56: ["🌧️", "Chuvisco"], 57: ["🌧️", "Chuvisco"], 61: ["🌧️", "Chuva fraca"], 63: ["🌧️", "Chuva"],
  65: ["🌧️", "Chuva forte"], 66: ["🌧️", "Chuva gelada"], 67: ["🌧️", "Chuva gelada"], 71: ["🌨️", "Neve"],
  73: ["🌨️", "Neve"], 75: ["❄️", "Neve forte"], 77: ["🌨️", "Neve"], 80: ["🌦️", "Pancadas"],
  81: ["🌧️", "Pancadas"], 82: ["⛈️", "Pancadas fortes"], 85: ["🌨️", "Neve"], 86: ["❄️", "Neve forte"],
  95: ["⛈️", "Tempestade"], 96: ["⛈️", "Tempestade"], 99: ["⛈️", "Tempestade"]
};
function wmoInfo(code) { return WMO[code] || ["🌥️", "Tempo instável"]; }

function renderTemp() {
  const v = isCelsius ? Math.round(currentTempC) : Math.round((currentTempC * 9) / 5 + 32);
  $("weatherTemp").textContent = `${v}°`;
}

function toggleTempUnit() {
  isCelsius = !isCelsius;
  renderTemp();
  showToast(isCelsius ? "Clima em °C" : "Clima em °F");
}

function loadWeather() {
  const url = "https://api.open-meteo.com/v1/forecast?latitude=-3.7361&longitude=-38.6531&current=temperature_2m,weather_code&hourly=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=America%2FFortaleza&forecast_days=2";
  fetch(url)
    .then((r) => r.json())
    .then((d) => {
      if (!d || !d.current) return;
      currentTempC = d.current.temperature_2m;
      renderTemp();
      const info = wmoInfo(d.current.weather_code);
      $("weatherIcon").textContent = info[0];
      $("weatherDesc").textContent = info[1];
      if (d.daily) {
        $("weatherHL").textContent = `H:${Math.round(d.daily.temperature_2m_max[0])}° L:${Math.round(d.daily.temperature_2m_min[0])}°`;
      }
      if (d.hourly && d.hourly.time) {
        const nowStr = new Date().toLocaleString("sv-SE", { timeZone: "America/Fortaleza" });
        const target = nowStr.slice(0, 13).replace(" ", "T") + ":00";
        let idx = d.hourly.time.indexOf(target);
        if (idx < 0) idx = 0;
        let html = "";
        for (let i = idx; i < idx + 6 && i < d.hourly.time.length; i++) {
          const hh = d.hourly.time[i].slice(11, 13);
          const t = Math.round(d.hourly.temperature_2m[i]);
          const ic = wmoInfo(d.hourly.weather_code[i])[0];
          html += `<div><div>${hh}</div><div>${ic}</div><div>${t}°</div></div>`;
        }
        if (html) $("weatherHours").innerHTML = html;
      }
    })
    .catch(() => { });
}

/* ============================================================
   10. BATERIA / ENERGIA
   ============================================================ */
let energyPct = 65;
function boostCaffeine() {
  energyPct = Math.min(100, energyPct + 5);
  $("batteryPct").textContent = energyPct + "%";
  showToast(`Energia atualizada: ${energyPct}% ⚡`);
}
function initBattery() {
  if (navigator.getBattery) {
    navigator.getBattery().then((b) => {
      const update = () => {
        const pct = Math.round(b.level * 100);
        energyPct = pct;
        $("batteryPct").textContent = pct + "%";
      };
      update();
      b.addEventListener("levelchange", update);
    }).catch(() => { });
  }
}

/* ============================================================
   11. MOSTRUÁRIO DE PROJETOS (5,5s por imagem)
   ============================================================ */
let showcaseIdx = 0, showcaseTimer = null;
let showcaseJustDragged = false;

function showcaseClick(e) {
  if (showcaseJustDragged) { showcaseJustDragged = false; return; }
  if (e.target.closest(".showcase-zoom, .showcase-dot")) return;
  openWin("winProjetos");
}

function renderShowcase(i, animate = true) {
  showcaseIdx = (i + SHOWCASE.length) % SHOWCASE.length;
  const item = SHOWCASE[showcaseIdx];
  const img = $("showcaseImg");
  const bar = $("showcaseBar");
  if (!img) return;

  const apply = () => {
    img.style.display = "block";
    img.src = item.img;
    img.alt = item.title;
    $("showcaseTitle").textContent = item.title;
    $("showcaseTag").textContent = item.tag;
    $("showcaseCaption").textContent = item.caption;
    const urlEl = $("showcaseUrl");
    if (urlEl) urlEl.textContent = item.url || "";
    img.classList.remove("is-fading");
    $("showcaseDots").innerHTML = SHOWCASE.map((_, k) =>
      `<button class="showcase-dot ${k === showcaseIdx ? "active" : ""}" onclick="event.stopPropagation(); goToShowcase(${k})" aria-label="Projeto ${k + 1}"></button>`
    ).join("");
    bar.classList.remove("run");
    void bar.offsetWidth;
    bar.classList.add("run");
  };

  if (animate) {
    img.classList.add("is-fading");
    setTimeout(apply, 220);
  } else {
    apply();
  }
}

function goToShowcase(i) {
  renderShowcase(i);
  restartShowcaseTimer();
}

function restartShowcaseTimer() {
  clearInterval(showcaseTimer);
  showcaseTimer = setInterval(() => renderShowcase(showcaseIdx + 1), 5500);
}

function openShowcaseLightbox() {
  const item = SHOWCASE[showcaseIdx];
  openLightbox(item.img, `${item.title} · ${item.caption}`);
}

/* ============================================================
   12. SPOTIFY
   ============================================================ */
function toggleSpotifyUrlBox() {
  const box = $("spotifyUrlBox");
  box.classList.toggle("open");
  if (box.classList.contains("open")) $("spotifyUrlInput").focus();
}

function applySpotifyUrl() {
  const raw = $("spotifyUrlInput").value.trim();
  const match = raw.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|playlist|album|episode|artist)\/([a-zA-Z0-9]+)/);
  if (!match) { showToast("Link inválido do Spotify."); return; }
  const embed = `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
  $("spotifyIframe").src = embed;
  storeSet("cherry_spotify_embed", embed);
  $("spotifyUrlBox").classList.remove("open");
  $("spotifyUrlInput").value = "";
  showToast("Spotify atualizado! 🎧");
}

function initSpotify() {
  const saved = storeGet("cherry_spotify_embed");
  if (saved) $("spotifyIframe").src = saved;
}

/* ============================================================
   13. RENDERIZAÇÃO DE CONTEÚDO
   ============================================================ */
function renderIconSlots() {
  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = ICONS[el.dataset.icon] || "";
  });
}

function renderProjects() {
  const grid = $("projectsGrid");
  if (!grid) return;
  grid.innerHTML = PROJECTS.map((p) => `
    <article class="project-card ${p.wide ? "wide" : ""}" id="proj-${p.id}" data-cats="${p.cats.join(" ")}">
      <div class="project-thumb ${p.img ? "" : "no-img"}" data-cover="${esc(p.cover || p.name.slice(0, 2))}">
        ${p.img ? `<img src="${p.img}" alt="Prévia do projeto ${esc(p.name)}" loading="lazy" onerror="this.parentElement.classList.add('no-img'); this.remove();" />` : ""}
        ${p.badge ? `<span class="project-badge ${p.badgeHot ? "hot" : ""}">${esc(p.badge)}</span>` : ""}
        ${p.img ? `<button class="thumb-zoom" onclick="openLightbox('${p.img}', '${esc(p.name)}')" aria-label="Ampliar imagem de ${esc(p.name)}" title="Ampliar">⤢</button>` : ""}
      </div>
      <div class="project-info">
        <div class="project-top">
          <strong class="project-name">${esc(p.name)}</strong>
          <span class="project-sub">${esc(p.sub)}</span>
        </div>
        <p class="project-desc">${esc(p.desc)}</p>
        <div class="tag-row">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="project-links">
          ${p.live ? `<a class="action-btn" href="${p.live}" target="_blank" rel="noopener">Ver no ar ↗</a>` : ""}
          ${p.repo ? `<a class="action-btn dark" href="${p.repo}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
        </div>
      </div>
    </article>`).join("");
}

let activeFilter = "all";
function filterProjects(cat) {
  activeFilter = cat;
  document.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b.dataset.filter === cat));
  let visible = 0;
  document.querySelectorAll("#projectsGrid .project-card").forEach((card) => {
    const cats = (card.dataset.cats || "").split(" ");
    const show = cat === "all" || cats.includes(cat);
    card.classList.toggle("hidden", !show);
    if (show) visible++;
  });
  if (cat !== "all") {
    showToast(`${visible} ${visible === 1 ? "projeto" : "projetos"} nessa categoria`);
  }
}

function openProject(id) {
  openWin("winProjetos");
  filterProjects("all");
  setTimeout(() => {
    const el = $("proj-" + id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
  }, 140);
}

function renderStacks() {
  const wrap = $("stackWrap");
  if (!wrap) return;
  wrap.innerHTML = STACKS.map((g) => `
    <div class="stack-group">
      <div class="stack-group-title"><span>${g.icon}</span>${esc(g.group)}</div>
      <div class="skill-grid">
        ${g.items.map((s) => `
          <div class="skill-tile">
            <span class="skill-mono" style="--c:${s.c};--tc:${s.tc || "#fff"}">${esc(s.m)}</span>
            <div><strong>${esc(s.n)}</strong><small>${esc(s.d)}</small></div>
          </div>`).join("")}
      </div>
    </div>`).join("");
}

function renderTimeline() {
  const wrap = $("timelineWrap");
  if (!wrap) return;
  wrap.innerHTML = TIMELINE.map((t) => `
    <div class="tl-item">
      <span class="tl-date">${esc(t.date)}</span>
      <h4>${esc(t.title)}</h4>
      <p>${esc(t.desc)}</p>
      <div class="tag-row">${t.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>
    </div>`).join("");
}

function renderCerts() {
  const list = $("certList");
  if (!list) return;
  list.innerHTML = CERTIFICADOS.map((c) => `
    <div class="cert-item">
      <span class="cert-seal-wrap"><img class="cert-seal" src="${c.img}" alt="Selo do certificado ${esc(c.t)}" loading="lazy" onerror="this.parentElement.textContent='🎓'" /></span>
      <div class="cert-info">
        <strong>${esc(c.t)}</strong>
        <small><em>${esc(c.org)}</em>${c.horas ? ` · ${esc(c.horas)}` : ""}${c.d ? ` · ${esc(c.d)}` : ""}</small>
      </div>
      ${c.tag ? `<span class="cert-tag">${esc(c.tag)}</span>` : ""}
    </div>`).join("");
}

function renderCV() {
  const grid = $("cvGrid");
  if (!grid) return;
  grid.innerHTML = CURRICULOS.map((c) => `
    <div class="cv-card ${c.tone}">
      <div class="cv-num">${esc(c.num)}</div>
      <div class="cv-info">
        <strong>${esc(c.titulo)}</strong>
        <p>${esc(c.desc)}</p>
        <small>📄 ${esc(c.arquivo.split("/").pop())}</small>
      </div>
      <div class="cv-actions">
        <a class="action-btn" href="${c.arquivo}" target="_blank" rel="noopener">Abrir PDF ↗</a>
        <a class="action-btn soft" href="${c.arquivo}" download>Baixar ⬇</a>
      </div>
    </div>`).join("");
}

function renderSocials() {
  const grid = $("socialGrid");
  if (!grid) return;
  grid.innerHTML = SOCIALS.map((s) => `
    <a class="social-card ${s.wide ? "wide" : ""}" href="${s.url}" target="_blank" rel="noopener"
      style="--brand:${s.brand};--tint:${s.tint || s.brand}">
      <span class="social-icon">${ICONS[s.key] || ""}</span>
      <span class="social-text">
        <strong>${esc(s.name)}</strong>
        <small>${esc(s.handle)}</small>
        <em>${esc(s.blurb)}</em>
      </span>
      <span class="social-arrow">↗</span>
    </a>`).join("");
}

/* ============================================================
   14. E-MAIL
   ============================================================ */
function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); cb(); }
  catch (e) { showToast("Não foi possível copiar. O e-mail é: " + text, 4500); }
  ta.remove();
}

function copyEmail() {
  const done = () => showToast(`📧 E-mail copiado: ${EMAIL}`, 3000);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(EMAIL).then(done).catch(() => fallbackCopy(EMAIL, done));
  } else {
    fallbackCopy(EMAIL, done);
  }
}

function copyPhone() {
  const done = () => showToast(`📱 Telefone copiado: ${PHONE}`, 3000);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(PHONE).then(done).catch(() => fallbackCopy(PHONE, done));
  } else {
    fallbackCopy(PHONE, done);
  }
}

/* ============================================================
   15. SPOTLIGHT (busca rápida)
   ============================================================ */
const spotItems = [
  { label: "👩‍💻 Sobre mim", hint: "bio · experiência · certificados", action: () => openWin("winSobre") },
  { label: "📁 Projetos", hint: "todos os projetos", action: () => openWin("winProjetos") },
  { label: "🧰 Stacks & tecnologias", hint: "o que eu uso", action: () => openWin("winStacks") },
  { label: "📄 Currículos (3 PDFs)", hint: "front-end · full stack · back-end", action: () => openWin("winCurriculo") },
  { label: "💌 Contato", hint: "e-mail, telefone e redes", action: () => openWin("winContato") },
  ...PROJECTS.map((p) => ({ label: `🛠️ ${p.name}`, hint: p.sub, action: () => openProject(p.id) })),
  ...SOCIALS.map((s) => ({ label: `🔗 ${s.name}`, hint: s.handle, action: () => window.open(s.url, "_blank", "noopener") })),
  { label: "📧 Copiar e-mail", hint: EMAIL, action: copyEmail },
  { label: "📱 Copiar telefone", hint: PHONE, action: copyPhone },
  { label: "💬 WhatsApp", hint: PHONE, action: () => window.open(WHATSAPP, "_blank", "noopener") },
  { label: "🍅 Iniciar / pausar Pomodoro", hint: "foco de 25 min", action: togglePomodoro },
  { label: "↺ Resetar posição dos widgets", hint: "layout do desktop", action: resetAllPositions },
  { label: "✦ Rever introdução", hint: "tela de boas-vindas", action: replayIntro }
];

let spotList = [], spotSel = 0;

function openSpot() {
  const s = $("spotlight");
  s.classList.add("open");
  $("spotInput").value = "";
  filterSpotlight("");
  setTimeout(() => $("spotInput").focus(), 30);
}

function toggleSpotlight() {
  const s = $("spotlight");
  if (s.classList.contains("open")) s.classList.remove("open");
  else openSpot();
}

function filterSpotlight(q) {
  const term = (q || "").toLowerCase().trim();
  spotList = spotItems.filter((i) => (i.label + " " + (i.hint || "")).toLowerCase().includes(term));
  spotSel = 0;
  $("spotResults").innerHTML = spotList.length
    ? spotList.map((i, k) => `<button class="spot-item ${k === 0 ? "selected" : ""}" onmouseenter="spotHover(${k})" onclick="runSpot(${k})"><span>${esc(i.label)}</span><small>${esc(i.hint || "")}</small></button>`).join("")
    : `<div class="spot-empty">Nada encontrado para “${esc(q || "")}”…</div>`;
}

function spotHover(k) {
  spotSel = k;
  updateSpotSel();
}

function updateSpotSel() {
  const els = $("spotResults").querySelectorAll(".spot-item");
  els.forEach((el, k) => el.classList.toggle("selected", k === spotSel));
  if (els[spotSel]) els[spotSel].scrollIntoView({ block: "nearest" });
}

function runSpot(k) {
  const item = spotList[k];
  if (!item) return;
  $("spotlight").classList.remove("open");
  item.action();
}

function spotKeydown(e) {
  if (e.key === "Escape") { $("spotlight").classList.remove("open"); return; }
  if (!spotList.length) return;
  if (e.key === "ArrowDown") { e.preventDefault(); spotSel = (spotSel + 1) % spotList.length; updateSpotSel(); }
  else if (e.key === "ArrowUp") { e.preventDefault(); spotSel = (spotSel - 1 + spotList.length) % spotList.length; updateSpotSel(); }
  else if (e.key === "Enter") { e.preventDefault(); runSpot(spotSel); }
}

/* ============================================================
   16. LIGHTBOX
   ============================================================ */
function openLightbox(src, cap) {
  $("lbImg").src = src;
  $("lbImg").alt = cap || "";
  $("lbCaption").textContent = cap || "";
  $("lightbox").classList.add("open");
  playSound("click");
}

function closeLightbox(e) {
  if (e) e.stopPropagation();
  $("lightbox").classList.remove("open");
}

/* ============================================================
   17. SONS
   ============================================================ */
let soundOn = false, actx = null;

function toggleSound() {
  soundOn = !soundOn;
  $("soundBtn").textContent = soundOn ? "🔊" : "🔇";
  if (soundOn) playSound("click");
  showToast(soundOn ? "Efeitos sonoros ligados 🔊" : "Efeitos sonoros desligados 🔇");
}

function playSound(t) {
  if (!soundOn) return;
  try {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    const now = actx.currentTime;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = "sine";
    o.connect(g);
    g.connect(actx.destination);
    if (t === "open") {
      o.frequency.setValueAtTime(620, now);
      o.frequency.exponentialRampToValueAtTime(940, now + 0.09);
    } else if (t === "close") {
      o.frequency.setValueAtTime(760, now);
      o.frequency.exponentialRampToValueAtTime(470, now + 0.08);
    } else {
      o.frequency.value = 780;
    }
    g.gain.setValueAtTime(0.045, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.1);
    o.start(now);
    o.stop(now + 0.11);
  } catch (e) { }
}

/* ============================================================
   18. DROPDOWNS, MENU DE CONTEXTO, DOCK E ATALHOS
   ============================================================ */
function closeAllDropdowns() {
  document.querySelectorAll(".mb-dropdown.open").forEach((d) => d.classList.remove("open"));
}

function toggleDropdown(id, e) {
  e.stopPropagation();
  const dd = $(id);
  if (!dd) return;
  const wasOpen = dd.classList.contains("open");
  closeAllDropdowns();
  if (!wasOpen) {
    const r = e.currentTarget.getBoundingClientRect();
    dd.style.left = Math.max(6, Math.min(r.left, window.innerWidth - (dd.offsetWidth || 230) - 8)) + "px";
    dd.classList.add("open");
  }
}

document.addEventListener("click", (e) => {
  if (!e.target.closest(".mb-dropdown")) closeAllDropdowns();
  if (!e.target.closest(".context-menu")) {
    const ctx = $("ctxMenu");
    if (ctx) ctx.classList.remove("open");
  }
});

document.addEventListener("contextmenu", (e) => {
  if (introOpen) return;
  const inDesktop = e.target.closest(".screen-wrapper") || e.target.id === "petals" || e.target.classList.contains("petal") || e.target.id === "cursorGlow";
  const blocked = e.target.closest("button, a, input, textarea, .modal-win, .dock, .spotlight, .mac-menubar, .mac-notch, .showcase-stage, .cal-num, .right-leopard, iframe");
  if (!inDesktop || blocked) return;
  e.preventDefault();
  const menu = $("ctxMenu");
  menu.classList.add("open");
  menu.style.left = Math.min(e.clientX, window.innerWidth - 236) + "px";
  menu.style.top = Math.min(e.clientY, window.innerHeight - 214) + "px";
});

function initDockMagnify() {
  const dock = $("dock");
  if (!dock) return;
  const items = Array.from(dock.querySelectorAll(".dock-item"));

  dock.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || window.innerWidth < 820) return;
    items.forEach((item) => {
      const r = item.getBoundingClientRect();
      const center = r.left + r.width / 2;
      const d = Math.abs(e.clientX - center);
      const max = 115;
      const scale = d > max ? 1 : 1 + 0.42 * Math.pow(1 - d / max, 2);
      item.style.transform = `translateY(${-(scale - 1) * 16}px) scale(${scale})`;
    });
  });

  dock.addEventListener("pointerleave", () => {
    items.forEach((item) => { item.style.transform = ""; });
  });

  items.forEach((item) => {
    item.addEventListener("click", () => {
      item.classList.remove("bouncing");
      void item.offsetWidth;
      item.classList.add("bouncing");
      setTimeout(() => item.classList.remove("bouncing"), 560);
    });
  });
}

document.addEventListener("keydown", (e) => {
  if (introOpen) {
    if (e.key === "Enter") { e.preventDefault(); enterDesktop(); }
    return;
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    toggleSpotlight();
    return;
  }
  if (e.key === "Escape") {
    const lb = $("lightbox"), spot = $("spotlight"), ctx = $("ctxMenu");
    if (lb && lb.classList.contains("open")) { lb.classList.remove("open"); return; }
    if (spot && spot.classList.contains("open")) { spot.classList.remove("open"); return; }
    if (ctx && ctx.classList.contains("open")) { ctx.classList.remove("open"); return; }
    const openDropdown = document.querySelector(".mb-dropdown.open");
    if (openDropdown) { closeAllDropdowns(); return; }
    const openWins = Array.from(document.querySelectorAll(".modal-win.open"))
      .sort((a, b) => (parseInt(b.style.zIndex) || 0) - (parseInt(a.style.zIndex) || 0));
    if (openWins.length) closeWin(openWins[0].id);
  }
});

/* ============================================================
   19. INIT
   ============================================================ */
function init() {
  renderIconSlots();
  renderProjects();
  renderStacks();
  renderTimeline();
  renderCerts();
  renderCV();
  renderSocials();

  updateClock();
  setInterval(updateClock, 1000);
  buildCalendar();
  loadWeather();
  initBattery();
  initSpotify();

  renderShowcase(0, false);
  restartShowcaseTimer();

  spawnPetals();
  initDraggableWidgets();
  initWindowDragging();
  initDockMagnify();
  syncDockState();
  handleIntroOnLoad();
}

init();
