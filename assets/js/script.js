/**
 * ============================================================================
 * PORTFÓLIO MATHEUS MENDES - JS PRINCIPAL
 * ============================================================================
 */

// --- 1. Dropdown de Contato na Navbar ---
const dropdownToggle = document.querySelector('.dropdown-toggle');
const dropdownMenu = document.querySelector('.dropdown-menu');

if (dropdownToggle && dropdownMenu) {
  dropdownToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isVisible = dropdownMenu.style.display === 'flex';
    dropdownMenu.style.display = isVisible ? 'none' : 'flex';
    dropdownToggle.setAttribute('aria-expanded', !isVisible);
  });

  window.addEventListener('click', (e) => {
    if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
      dropdownMenu.style.display = 'none';
      dropdownToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// --- 2. Botão Flutuante Voltar ao Topo ---
const btnTopo = document.getElementById('btn-topo');
if (btnTopo) {
  window.addEventListener('scroll', () => {
    btnTopo.style.display = window.scrollY > 300 ? 'flex' : 'none';
  });

  btnTopo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// --- 3. Menu Hambúrguer (Mobile) ---
const menuToggle = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

function fecharMenuMobile() {
  if (!navLinks) return;
  navLinks.classList.remove('active');
  if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const aberto = navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(aberto));
  });

  window.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
      fecharMenuMobile();
    }
  });

  // Fecha o menu ao escolher uma seção
  navLinks.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', fecharMenuMobile);
  });
}

// Esc fecha menu e dropdown
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  fecharMenuMobile();
  if (dropdownMenu && dropdownMenu.style.display === 'flex') {
    dropdownMenu.style.display = 'none';
    dropdownToggle.setAttribute('aria-expanded', 'false');
    dropdownToggle.focus();
  }
});

// --- 4. Alternador de Tema (Claro / Escuro) com persistência ---
const themeToggle = document.getElementById('theme-toggle');

function aplicarTema(claro) {
  document.body.classList.toggle('light', claro);
  if (themeToggle) {
    themeToggle.textContent = claro ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-pressed', String(claro));
  }
}

(function iniciarTema() {
  let salvo = null;
  try { salvo = localStorage.getItem('tema'); } catch (_) { /* storage indisponível */ }
  const prefereClaro = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  aplicarTema(salvo ? salvo === 'light' : prefereClaro);
})();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const claro = !document.body.classList.contains('light');
    aplicarTema(claro);
    try { localStorage.setItem('tema', claro ? 'light' : 'dark'); } catch (_) { /* ignora */ }
  });
}

// --- 5. Inicialização e Renderização Dinâmica dos Projetos ---
document.addEventListener("DOMContentLoaded", () => {
  carregarProjetos();
});

// Imagem provisória (SVG embutido). Para usar um print real, preencha "imagem" no projetos.json.
function placeholderSvg(proj) {
  const redes = proj.categoria === "redes";
  const [a, b] = redes ? ["#0ea5e9", "#1e3a8a"] : ["#2f7dff", "#0b1b4d"];
  const conteudo = redes
    ? '<g stroke="#4c93ff" stroke-width="3" opacity=".8"><path d="M200 190 L320 150 L440 200 M320 150 L320 250 M200 190 L320 250 L440 200"/></g><g fill="#4c93ff"><circle cx="200" cy="190" r="14"/><circle cx="320" cy="150" r="16"/><circle cx="440" cy="200" r="14"/><circle cx="320" cy="250" r="14"/></g>'
    : '<g fill="#4c93ff"><rect x="136" y="120" width="150" height="10" rx="5"/><rect x="156" y="144" width="230" height="10" rx="5" opacity=".6"/><rect x="156" y="168" width="180" height="10" rx="5" opacity=".6"/><rect x="136" y="192" width="120" height="10" rx="5"/><rect x="156" y="216" width="260" height="10" rx="5" opacity=".6"/><rect x="136" y="240" width="90" height="10" rx="5"/></g>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><g fill="#fff" opacity=".1"><circle cx="570" cy="50" r="110"/><circle cx="50" cy="340" r="90"/></g><rect x="110" y="52" width="420" height="236" rx="16" fill="#071029" opacity=".9"/><rect x="110" y="52" width="420" height="32" rx="16" fill="#0d1a3d"/><circle cx="134" cy="68" r="5" fill="#ff5f57"/><circle cx="152" cy="68" r="5" fill="#febc2e"/><circle cx="170" cy="68" r="5" fill="#28c840"/>${conteudo}<text x="320" y="324" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="15" fill="#fff" opacity=".7">Prévia do projeto</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function escapeHtml(valor) {
  return String(valor ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const GITHUB_PERFIL = "https://github.com/MatheusHenrique09";

function mostrarMensagem(container, html) {
  const aviso = document.createElement("p");
  aviso.className = "empty-state";
  aviso.dataset.aviso = "true";
  aviso.innerHTML = html;
  container.appendChild(aviso);
}

async function carregarProjetos() {
  const container = document.getElementById("projects-container");
  try {
    const response = await fetch('assets/js/projetos.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const projetos = await response.json();
    renderizarProjetos(projetos);
    configurarFiltros();
    configurarCarrossel();
    configurarModal();
  } catch (error) {
    console.error("Erro ao carregar o acervo de projetos JSON:", error);
    if (container) {
      const local = location.protocol === "file:";
      mostrarMensagem(
        container,
        local
          ? 'Para ver os projetos, abra o site por um servidor local (por exemplo <code>python -m http.server</code>).'
          : `Não foi possível carregar os projetos agora. Veja todos no <a href="${GITHUB_PERFIL}" target="_blank" rel="noopener noreferrer">GitHub</a>.`
      );
    }
  }
}

function renderizarProjetos(projetos) {
  const container = document.getElementById("projects-container");
  if (!container) return;
  container.innerHTML = "";

  projetos.forEach((proj) => {
    const tagsHtml = (proj.tecnologias || [])
      .map((tech) => `<span class="tag">${escapeHtml(tech)}</span>`)
      .join("");

    const cardHtml = `
      <div class="card" data-category="${escapeHtml(proj.categoria)}">
        <div class="card-thumb">
          <img src="${proj.imagem ? escapeHtml(proj.imagem) : placeholderSvg(proj)}" alt="${proj.imagem ? 'Prévia do projeto ' + escapeHtml(proj.titulo) : ''}" loading="lazy" decoding="async">
        </div>
        <h3>${escapeHtml(proj.titulo)}</h3>
        <p>${escapeHtml(proj.descricao)}</p>
        <div class="tech-tags">
          ${tagsHtml}
        </div>
        <div class="card-links">
          <button type="button" class="btn-card btn-modal"
            data-title="${escapeHtml(proj.titulo)}"
            data-problem="${escapeHtml(proj.problema || 'Problema não catalogado.')}"
            data-challenge="${escapeHtml(proj.desafio || 'Desafio técnico não especificado.')}"
            data-arch="${escapeHtml(proj.arquitetura || 'Arquitetura padrão.')}"
            data-github="${escapeHtml(proj.linkGithub)}">
            <i class="fas fa-info-circle"></i> Detalhes
          </button>
          <a href="${escapeHtml(proj.linkGithub)}" target="_blank" rel="noopener noreferrer" class="btn-card">
            <i class="fab fa-github"></i> Código
          </a>
        </div>
      </div>
    `;

    container.insertAdjacentHTML("beforeend", cardHtml);
  });
}

// --- 6. Controle do Carrossel de 3 Cards ---
function configurarCarrossel() {
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const container = document.getElementById("projects-container");

  if (!prevBtn || !nextBtn || !container) return;

  function atualizarEstadoSetas() {
    const scrollLeft = container.scrollLeft;
    const maxScroll = container.scrollWidth - container.clientWidth;

    prevBtn.disabled = scrollLeft <= 5;
    nextBtn.disabled = scrollLeft >= maxScroll - 5;
  }

  prevBtn.addEventListener("click", () => {
    container.scrollBy({ left: -container.clientWidth, behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    container.scrollBy({ left: container.clientWidth, behavior: "smooth" });
  });

  container.addEventListener("scroll", atualizarEstadoSetas);
  window.addEventListener("resize", atualizarEstadoSetas);
  atualizarEstadoSetas();
}

// --- 7. Filtros por Categoria (seletor segmentado com indicador deslizante) ---
function configurarFiltros() {
  const grupo = document.querySelector(".filter-buttons");
  const filterBtns = [...document.querySelectorAll(".btn-filter")];
  const container = document.getElementById("projects-container");
  const status = document.getElementById("filter-status");
  if (!grupo || !container) return;

  const todos = () => [...container.querySelectorAll(".card")];
  const total = todos().length;

  // Contador em cada opção
  filterBtns.forEach((btn) => {
    const f = btn.dataset.filter;
    const n = f === "all" ? total : todos().filter((c) => c.dataset.category === f).length;
    btn.insertAdjacentHTML("beforeend", `<span class="count">${n}</span>`);
  });

  // Indicador deslizante
  const glider = document.createElement("span");
  glider.className = "filter-glider";
  glider.setAttribute("aria-hidden", "true");
  grupo.prepend(glider);

  const moverGlider = () => {
    const ativo = grupo.querySelector(".btn-filter.active");
    if (!ativo) return;
    glider.style.width = ativo.offsetWidth + "px";
    glider.style.transform = `translateX(${ativo.offsetLeft}px)`;
    grupo.scrollTo({ left: ativo.offsetLeft - (grupo.clientWidth - ativo.offsetWidth) / 2, behavior: "smooth" });
  };
  moverGlider();
  window.addEventListener("resize", moverGlider);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moverGlider);

  const atualizarStatus = (visiveis) => {
    if (status) status.textContent = `Mostrando ${visiveis} de ${total} projeto${total === 1 ? "" : "s"}`;
  };
  atualizarStatus(total);

  let timer = null;
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("active")) return;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      moverGlider();

      const valor = btn.dataset.filter;
      let visiveis = 0;
      container.querySelectorAll("[data-aviso]").forEach((el) => el.remove());

      todos().forEach((card) => {
        const mostrar = valor === "all" || card.dataset.category === valor;
        if (mostrar) {
          visiveis++;
          card.style.display = "flex";
          requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove("is-out")));
        } else {
          card.classList.add("is-out");
        }
      });

      atualizarStatus(visiveis);
      clearTimeout(timer);
      timer = setTimeout(() => {
        todos().forEach((card) => {
          if (card.classList.contains("is-out")) card.style.display = "none";
        });
        if (visiveis === 0) mostrarMensagem(container, "Nenhum projeto nesta categoria ainda.");
        container.scrollTo({ left: 0, behavior: "auto" });
        container.dispatchEvent(new Event("scroll"));
      }, 240);
    });
  });
}

// --- 8. Modal Interativa (Delegação de Eventos para Elementos Dinâmicos) ---
function configurarModal() {
  const modal = document.getElementById("project-modal");
  const closeModalBtn = document.getElementById("close-modal");
  let focoAnterior = null;

  if (!modal) return;

  const abrirModal = (btn) => {
    document.getElementById("modal-title").innerText = btn.dataset.title || "";
    document.getElementById("modal-problem").innerText = btn.dataset.problem || "";
    document.getElementById("modal-challenge").innerText = btn.dataset.challenge || "";
    document.getElementById("modal-arch").innerText = btn.dataset.arch || "";
    document.getElementById("modal-github").href = btn.dataset.github || "#";

    focoAnterior = btn;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    if (closeModalBtn) closeModalBtn.focus();
  };

  const fecharModal = () => {
    if (!modal.classList.contains("show")) return;
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    if (focoAnterior && document.contains(focoAnterior)) focoAnterior.focus();
  };

  document.addEventListener("click", (e) => {
    const btnModal = e.target.closest(".btn-modal");
    if (btnModal) abrirModal(btnModal);
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", fecharModal);

  window.addEventListener("click", (e) => {
    if (e.target === modal) fecharModal();
  });

  // Esc fecha; Tab fica preso dentro do modal
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("show")) return;
    if (e.key === "Escape") {
      fecharModal();
      return;
    }
    if (e.key === "Tab") {
      const focaveis = [...modal.querySelectorAll("a[href], button:not([disabled])")];
      if (!focaveis.length) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    }
  });
}

// --- 11. Destaque da seção atual no menu ---
(() => {
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  if (!('IntersectionObserver' in window) || !links.length) return;

  const porId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => {
        a.classList.remove('active');
        a.removeAttribute('aria-current');
      });
      const link = porId.get(entry.target.id);
      if (link) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'true');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  porId.forEach((_, id) => {
    const secao = document.getElementById(id);
    if (secao) observer.observe(secao);
  });
})();

// --- 12. Formulário de contato (abre o app de e-mail com a mensagem pronta) ---
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const corpo = `${d.get('mensagem')}\n\n— ${d.get('nome')} (${d.get('email')})`;
    location.href = `mailto:MatheusHdom@Gmail.com?subject=${encodeURIComponent(d.get('assunto'))}&body=${encodeURIComponent(corpo)}`;
  });
})();

// --- 13. Foto de perfil: inclinação (parallax) e brilho ao passar o mouse ---
(() => {
  const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fino || reduzir) return;
  document.querySelectorAll('.photo-fx').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
      el.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
      el.style.setProperty('--tx', (-x * 14).toFixed(1) + 'px');
      el.style.setProperty('--ty', (-y * 14).toFixed(1) + 'px');
    });
    el.addEventListener('mouseleave', () => {
      ['--rx', '--ry', '--tx', '--ty'].forEach((v) => el.style.removeProperty(v));
    });
  });
})();

// --- 14. Rolagem seção por seção (desktop com mouse) ---
(() => {
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 981px) and (hover: hover) and (pointer: fine)');
  const header = document.querySelector('header');
  const stops = [...document.querySelectorAll('main > section'), document.querySelector('.footer')].filter(Boolean);
  if (!header || stops.length < 2) return;

  const H = () => header.offsetHeight;
  const topoAbs = (el) => el.getBoundingClientRect().top + window.scrollY;
  const alvo = (el) => (el.classList.contains('footer')
    ? document.documentElement.scrollHeight - window.innerHeight
    : Math.max(0, topoAbs(el) - H()));
  const atual = () => {
    const ref = window.scrollY + H() + 2;
    let i = 0;
    stops.forEach((s, k) => { if (topoAbs(s) <= ref) i = k; });
    return i;
  };

  let travado = false;
  let ultimo = 0;
  const liberar = () => {
    if (performance.now() - ultimo < 140) setTimeout(liberar, 60);
    else travado = false;
  };

  window.addEventListener('wheel', (e) => {
    if (!desktop.matches || reduzir.matches || e.ctrlKey) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    if (document.querySelector('.modal.show')) return;

    e.preventDefault();
    ultimo = performance.now();
    if (travado) return;

    const dir = Math.sign(e.deltaY);
    const i = atual();
    const rect = stops[i].getBoundingClientRect();

    // Ainda há conteúdo da seção atual para ver: rola só até a borda dela
    if (dir > 0) {
      const resta = rect.bottom - window.innerHeight;
      if (resta > 6) { window.scrollBy(0, Math.min(e.deltaY, resta)); return; }
    } else {
      const acima = H() - rect.top;
      if (acima > 6) { window.scrollBy(0, -Math.min(-e.deltaY, acima)); return; }
    }

    const j = Math.min(stops.length - 1, Math.max(0, i + dir));
    if (j === i) return;
    travado = true;
    window.scrollTo({ top: alvo(stops[j]), behavior: 'smooth' });
    setTimeout(liberar, 700);
  }, { passive: false });
})();

// --- 15. Competências: holofote no cartão e entrada suave ao rolar ---
(() => {
  document.querySelectorAll('.skill').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduzir || !('IntersectionObserver' in window)) return;

  const alvos = [...document.querySelectorAll('.skill, .timeline li, .cert')];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('in');
      io.unobserve(el);
      // Remove as classes depois da animação para não interferir no hover
      setTimeout(() => el.classList.remove('reveal', 'in'), 1400);
    });
  }, { threshold: 0.15 });

  alvos.forEach((el, i) => {
    el.style.setProperty('--d', (i % 3) * 0.1 + 's');
    el.classList.add('reveal');
    io.observe(el);
  });
})();
