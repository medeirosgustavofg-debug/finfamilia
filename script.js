/**
 * FinFamília — Sistema de Controle Financeiro Familiar
 * script.js — Lógica completa do sistema
 *
 * Módulos:
 *   1. Gerenciamento de Estado & LocalStorage
 *   2. Utilitários
 *   3. Navegação & UI
 *   4. Dashboard
 *   5. Receitas
 *   6. Despesas
 *   7. Metas
 *   8. Relatórios
 *   9. Inteligência Financeira
 *  10. Gráficos (Chart.js)
 *  11. Exportação
 *  12. Inicialização
 */

/* ===========================================================
   1. GERENCIAMENTO DE ESTADO & LOCALSTORAGE
=========================================================== */

/** Estado global do aplicativo */
const AppState = {
  receitas: [],
  despesas: [],
  metas: [],
  limiteMensal: 0,
  theme: 'dark'
};

/** Chaves do LocalStorage */
const STORAGE_KEYS = {
  receitas:  'finfamilia_receitas',
  despesas:  'finfamilia_despesas',
  metas:     'finfamilia_metas',
  limite:    'finfamilia_limite',
  theme:     'finfamilia_theme'
};

/** Carrega todos os dados do LocalStorage para o AppState */
function loadFromStorage() {
  AppState.receitas     = JSON.parse(localStorage.getItem(STORAGE_KEYS.receitas)  || '[]');
  AppState.despesas     = JSON.parse(localStorage.getItem(STORAGE_KEYS.despesas)  || '[]');
  AppState.metas        = JSON.parse(localStorage.getItem(STORAGE_KEYS.metas)     || '[]');
  AppState.limiteMensal = parseFloat(localStorage.getItem(STORAGE_KEYS.limite)    || '0');
  AppState.theme        = localStorage.getItem(STORAGE_KEYS.theme) || 'dark';
}

/** Persiste um conjunto de dados no LocalStorage */
function saveToStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

/* ===========================================================
   2. UTILITÁRIOS
=========================================================== */

/** Formata número como moeda BRL */
function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value || 0);
}

/** Formata data para exibição (DD/MM/AAAA) */
function formatDate(dateStr) {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

/** Retorna data atual no formato YYYY-MM-DD */
function todayISO() {
  return new Date().toISOString().split('T')[0];
}

/** Gera ID único */
function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

/** Nomes dos meses em português */
const MESES = [
  'Janeiro','Fevereiro','Março','Abril','Maio','Junho',
  'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'
];

/** Retorna mês e ano atualmente selecionados no seletor global */
function getSelectedPeriod() {
  const month = parseInt(document.getElementById('globalMonth').value);
  const year  = parseInt(document.getElementById('globalYear').value);
  return { month, year };
}

/** Filtra array pelo mês/ano da propriedade `data` */
function filterByPeriod(arr, month, year) {
  return arr.filter(item => {
    const d = new Date(item.data + 'T00:00:00');
    return d.getMonth() === month && d.getFullYear() === year;
  });
}

/** Retorna soma de valores de um array */
function sumValues(arr) {
  return arr.reduce((acc, item) => acc + (parseFloat(item.valor) || 0), 0);
}

/** Agrupa despesas por categoria e retorna objeto {categoria: total} */
function groupByCategory(arr) {
  return arr.reduce((acc, item) => {
    acc[item.categoria] = (acc[item.categoria] || 0) + parseFloat(item.valor);
    return acc;
  }, {});
}

/** Exibe toast de notificação */
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  toast.innerHTML = `<span>${icons[type]}</span> ${msg}`;
  toast.className = `toast show ${type}`;
  setTimeout(() => {
    toast.className = 'toast';
  }, 3200);
}

/** Abre um modal pelo ID */
function openModal(id) {
  document.getElementById(id).classList.add('open');
}

/** Fecha um modal pelo ID */
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

/** Mapeia categorias a cores para gráficos */
const CATEGORY_COLORS = {
  'Moradia':          '#4d9fff',
  'Alimentação':      '#ff6b6b',
  'Transporte':       '#ffd166',
  'Saúde':            '#06d6a0',
  'Educação':         '#a78bfa',
  'Lazer':            '#f97316',
  'Vestuário':        '#ec4899',
  'Serviços':         '#94a3b8',
  'Outros':           '#64748b',
  'Salário':          '#00d68f',
  'Extra':            '#22d3ee',
  'Investimentos':    '#818cf8',
  'Freelance':        '#fb923c',
  'Aluguel Recebido': '#a3e635'
};

/** Retorna cor de badge baseada na categoria */
function badgeClass(categoria) {
  const map = {
    'Moradia':'blue','Alimentação':'red','Transporte':'yellow',
    'Saúde':'green','Educação':'blue','Lazer':'yellow',
    'Salário':'green','Extra':'blue','Investimentos':'blue',
    'Freelance':'yellow','Aluguel Recebido':'green'
  };
  return `badge badge-${map[categoria] || 'gray'}`;
}

/* ===========================================================
   3. NAVEGAÇÃO & UI
=========================================================== */

/** Troca de página ativa */
function navigateTo(page) {
  // Atualiza links do menu
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });

  // Oculta todas as páginas e exibe a correta
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  document.getElementById(`page-${page}`).classList.add('active');

  // Atualiza título da topbar
  const titles = {
    dashboard: 'Dashboard',
    receitas:  'Receitas',
    despesas:  'Despesas',
    metas:     'Metas Financeiras',
    relatorios:'Relatórios'
  };
  document.getElementById('pageTitle').textContent = titles[page] || page;

  // Fecha sidebar em mobile
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');

  // Renderiza a página correspondente
  renderPage(page);
}

/** Renderiza a página ativa */
function renderPage(page) {
  const { month, year } = getSelectedPeriod();

  if (page === 'dashboard')  renderDashboard(month, year);
  if (page === 'receitas')   renderReceitas(month, year);
  if (page === 'despesas')   renderDespesas(month, year);
  if (page === 'metas')      renderMetas();
  if (page === 'relatorios') renderRelatorios(year);
}

/** Retorna a página atualmente ativa */
function getActivePage() {
  const active = document.querySelector('.nav-item.active');
  return active ? active.dataset.page : 'dashboard';
}

/** Alterna entre dark/light mode */
function toggleTheme() {
  const html  = document.documentElement;
  const icon  = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');

  if (html.dataset.theme === 'dark') {
    html.dataset.theme = 'light';
    icon.className  = 'fa-solid fa-sun';
    label.textContent = 'Modo Claro';
    AppState.theme = 'light';
  } else {
    html.dataset.theme = 'dark';
    icon.className  = 'fa-solid fa-moon';
    label.textContent = 'Modo Escuro';
    AppState.theme = 'dark';
  }

  localStorage.setItem(STORAGE_KEYS.theme, AppState.theme);
  // Atualiza gráficos existentes com novas cores
  updateChartsTheme();
}

/** Aplica o tema salvo ao iniciar */
function applyTheme() {
  const html  = document.documentElement;
  const icon  = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');

  html.dataset.theme = AppState.theme;

  if (AppState.theme === 'light') {
    icon.className    = 'fa-solid fa-sun';
    label.textContent = 'Modo Claro';
  } else {
    icon.className    = 'fa-solid fa-moon';
    label.textContent = 'Modo Escuro';
  }
}

/** Popula seletor de anos (ano atual ± 2) */
function populateYearSelector() {
  const select   = document.getElementById('globalYear');
  const thisYear = new Date().getFullYear();

  for (let y = thisYear - 2; y <= thisYear + 1; y++) {
    const opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y;
    if (y === thisYear) opt.selected = true;
    select.appendChild(opt);
  }
}

/** Define mês atual como selecionado */
function setCurrentMonth() {
  const sel = document.getElementById('globalMonth');
  sel.value = new Date().getMonth();
}

/* ===========================================================
   4. DASHBOARD
=========================================================== */

/** Renderiza o dashboard completo */
function renderDashboard(month, year) {
  const receitas  = filterByPeriod(AppState.receitas, month, year);
  const despesas  = filterByPeriod(AppState.despesas, month, year);
  const totalRec  = sumValues(receitas);
  const totalDesp = sumValues(despesas);
  const economia  = totalRec - totalDesp;
  const taxaEcon  = totalRec > 0 ? ((economia / totalRec) * 100) : 0;

  // KPI — Saldo Atual (todas as transações até este mês/ano)
  const saldoTotal = calcSaldoGeral(month, year);
  document.getElementById('kpiSaldo').textContent    = formatCurrency(saldoTotal);
  document.getElementById('kpiSaldoSub').textContent = saldoTotal >= 0
    ? '💚 Balanço positivo'
    : '🔴 Balanço negativo';
  document.getElementById('kpiSaldo').style.color = saldoTotal >= 0 ? 'var(--green)' : 'var(--red)';

  // KPI — Receitas
  document.getElementById('kpiReceitas').textContent   = formatCurrency(totalRec);
  document.getElementById('kpiReceitasSub').textContent = `${receitas.length} lançamento(s)`;

  // KPI — Despesas
  document.getElementById('kpiDespesas').textContent    = formatCurrency(totalDesp);
  document.getElementById('kpiDespesasSub').textContent = `${despesas.length} lançamento(s)`;

  // KPI — Economia
  document.getElementById('kpiEconomia').textContent    = formatCurrency(economia);
  document.getElementById('kpiEconomiaSub').textContent = `${taxaEcon.toFixed(1)}% da receita`;
  document.getElementById('kpiEconomia').style.color    = economia >= 0 ? 'var(--green)' : 'var(--red)';

  // Alerta de limite mensal
  checkLimitAlert(totalDesp);

  // Gráficos
  renderChartEvolucao(month, year);
  renderChartCategorias(despesas);

  // Análise inteligente
  renderInsights(receitas, despesas, totalRec, totalDesp, taxaEcon, month, year);

  // Ranking de gastos
  renderRankingDashboard(despesas);

  // Metas mini
  renderMetasMini();
}

/** Calcula o saldo acumulado até o mês/ano informado */
function calcSaldoGeral(month, year) {
  const limDate = new Date(year, month + 1, 0); // último dia do mês

  const totalRec = AppState.receitas
    .filter(r => new Date(r.data + 'T00:00:00') <= limDate)
    .reduce((a, r) => a + parseFloat(r.valor), 0);

  const totalDesp = AppState.despesas
    .filter(d => new Date(d.data + 'T00:00:00') <= limDate)
    .reduce((a, d) => a + parseFloat(d.valor), 0);

  return totalRec - totalDesp;
}

/** Verifica se ultrapassou limite e exibe alerta */
function checkLimitAlert(totalDesp) {
  const banner = document.getElementById('alertBanner');
  const limit  = AppState.limiteMensal;

  if (limit > 0 && totalDesp > limit) {
    const over  = totalDesp - limit;
    const pct   = ((totalDesp / limit - 1) * 100).toFixed(1);
    banner.style.display = 'flex';
    banner.innerHTML = `
      <i class="fa-solid fa-triangle-exclamation"></i>
      Atenção! Você ultrapassou seu limite mensal de ${formatCurrency(limit)} 
      em ${formatCurrency(over)} (${pct}% acima).
    `;
  } else {
    banner.style.display = 'none';
  }
}

/* ===========================================================
   5. RECEITAS
=========================================================== */

/** Renderiza listagem de receitas com filtros */
function renderReceitas(month, year) {
  const filtroMes  = document.getElementById('filtroReceitaMes').value;
  const filtroCat  = document.getElementById('filtroReceitaCategoria').value;

  let dados = [...AppState.receitas];

  // Filtro por mês
  if (filtroMes !== '') {
    const [fy, fm] = filtroMes.split('-').map(Number);
    dados = dados.filter(r => {
      const d = new Date(r.data + 'T00:00:00');
      return d.getFullYear() === fy && d.getMonth() === fm;
    });
  }

  // Filtro por categoria
  if (filtroCat) {
    dados = dados.filter(r => r.categoria === filtroCat);
  }

  // Ordena por data DESC
  dados.sort((a, b) => b.data.localeCompare(a.data));

  const total = sumValues(dados);
  document.getElementById('totalReceitasFiltro').textContent = formatCurrency(total);

  const tbody = document.getElementById('tbodyReceitas');

  if (dados.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="5">Nenhuma receita encontrada.</td></tr>`;
    return;
  }

  tbody.innerHTML = dados.map(r => `
    <tr>
      <td>${formatDate(r.data)}</td>
      <td>${r.descricao}</td>
      <td><span class="${badgeClass(r.categoria)}">${r.categoria}</span></td>
      <td class="valor-receita">${formatCurrency(r.valor)}</td>
      <td>
        <button class="btn-edit" onclick="editReceita('${r.id}')">
          <i class="fa-solid fa-pen-to-square"></i> Editar
        </button>
        <button class="btn-danger" onclick="deleteReceita('${r.id}')">
          <i class="fa-solid fa-trash"></i> Excluir
        </button>
      </td>
    </tr>
  `).join('');
}

/** Popula filtros de mês nas páginas de receitas/despesas */
function populateMonthFilters() {
  const allDates = [
    ...AppState.receitas.map(r => r.data),
    ...AppState.despesas.map(d => d.data)
  ];

  const unique = [...new Set(allDates.map(d => {
    const dt = new Date(d + 'T00:00:00');
    return `${dt.getFullYear()}-${dt.getMonth()}`;
  }))].sort().reverse();

  const makeOptions = (selectId) => {
    const sel = document.getElementById(selectId);
    const cur = sel.value;
    sel.innerHTML = '<option value="">Todos os meses</option>';

    unique.forEach(ym => {
      const [y, m] = ym.split('-').map(Number);
      const opt = document.createElement('option');
      opt.value = `${y}-${m}`;
      opt.textContent = `${MESES[m]} ${y}`;
      sel.appendChild(opt);
    });

    sel.value = cur;
  };

  makeOptions('filtroReceitaMes');
  makeOptions('filtroDesMes');
}

/** Salva receita (nova ou edição) */
function salvarReceita() {
  const id        = document.getElementById('receitaId').value;
  const data      = document.getElementById('receitaData').value;
  const descricao = document.getElementById('receitaDescricao').value.trim();
  const valor     = parseFloat(document.getElementById('receitaValor').value);
  const categoria = document.getElementById('receitaCategoria').value;

  if (!data || !descricao || !valor || valor <= 0) {
    showToast('Preencha todos os campos obrigatórios.', 'error');
    return;
  }

  if (id) {
    // Edição
    const idx = AppState.receitas.findIndex(r => r.id === id);
    if (idx !== -1) {
      AppState.receitas[idx] = { id, data, descricao, valor, categoria };
    }
    showToast('Receita atualizada!', 'success');
  } else {
    // Nova
    AppState.receitas.push({ id: genId(), data, descricao, valor, categoria });
    showToast('Receita adicionada!', 'success');
  }

  saveToStorage(STORAGE_KEYS.receitas, AppState.receitas);
  closeModal('modalReceita');
  populateMonthFilters();
  renderPage(getActivePage());
}

/** Abre modal de edição de receita */
function editReceita(id) {
  const rec = AppState.receitas.find(r => r.id === id);
  if (!rec) return;

  document.getElementById('receitaId').value          = rec.id;
  document.getElementById('receitaData').value        = rec.data;
  document.getElementById('receitaDescricao').value   = rec.descricao;
  document.getElementById('receitaValor').value       = rec.valor;
  document.getElementById('receitaCategoria').value   = rec.categoria;
  document.getElementById('modalReceitaTitle').textContent = 'Editar Receita';

  openModal('modalReceita');
}

/** Exclui receita com confirmação */
function deleteReceita(id) {
  if (!confirm('Excluir esta receita?')) return;
  AppState.receitas = AppState.receitas.filter(r => r.id !== id);
  saveToStorage(STORAGE_KEYS.receitas, AppState.receitas);
  showToast('Receita excluída.', 'warning');
  populateMonthFilters();
  renderPage(getActivePage());
}

/* ===========================================================
   6. DESPESAS
=========================================================== */

/** Renderiza listagem de despesas com filtros */
function renderDespesas(month, year) {
  const filtroMes  = document.getElementById('filtroDesMes').value;
  const filtroCat  = document.getElementById('filtroDesCategoria').value;
  const filtroTipo = document.getElementById('filtroDesTipo').value;

  let dados = [...AppState.despesas];

  if (filtroMes !== '') {
    const [fy, fm] = filtroMes.split('-').map(Number);
    dados = dados.filter(d => {
      const dt = new Date(d.data + 'T00:00:00');
      return dt.getFullYear() === fy && dt.getMonth() === fm;
    });
  }

  if (filtroCat)  dados = dados.filter(d => d.categoria === filtroCat);
  if (filtroTipo) dados = dados.filter(d => d.tipo      === filtroTipo);

  dados.sort((a, b) => b.data.localeCompare(a.data));

  const total = sumValues(dados);
  document.getElementById('totalDespesasFiltro').textContent = formatCurrency(total);

  const tbody = document.getElementById('tbodyDespesas');

  if (dados.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="6">Nenhuma despesa encontrada.</td></tr>`;
    return;
  }

  tbody.innerHTML = dados.map(d => `
    <tr>
      <td>${formatDate(d.data)}</td>
      <td>${d.descricao}</td>
      <td><span class="${badgeClass(d.categoria)}">${d.categoria}</span></td>
      <td>
        <span class="badge ${d.tipo === 'Fixa' ? 'badge-blue' : 'badge-yellow'}">
          ${d.tipo}
        </span>
      </td>
      <td class="valor-despesa">${formatCurrency(d.valor)}</td>
      <td>
        <button class="btn-edit" onclick="editDespesa('${d.id}')">
          <i class="fa-solid fa-pen-to-square"></i> Editar
        </button>
        <button class="btn-danger" onclick="deleteDespesa('${d.id}')">
          <i class="fa-solid fa-trash"></i> Excluir
        </button>
      </td>
    </tr>
  `).join('');

  // Atualiza indicador de limite na página de despesas
  updateLimitIndicator(total);
}

/** Atualiza indicador visual de limite na página de despesas */
function updateLimitIndicator(totalDesp) {
  const indicator = document.getElementById('limitIndicator');
  const limitText = document.getElementById('limitText');
  const limit     = AppState.limiteMensal;

  if (limit <= 0) {
    indicator.style.display = 'none';
    return;
  }

  indicator.style.display = 'flex';
  const pct = (totalDesp / limit) * 100;

  if (pct < 80) {
    indicator.className = 'limit-indicator ok';
    limitText.textContent = `Limite: ${formatCurrency(limit)} (${pct.toFixed(0)}% usado)`;
  } else if (pct < 100) {
    indicator.className = 'limit-indicator warn';
    limitText.textContent = `⚠️ ${pct.toFixed(0)}% do limite!`;
  } else {
    indicator.className = 'limit-indicator danger';
    limitText.textContent = `🚫 Limite ultrapassado! ${formatCurrency(totalDesp)}/${formatCurrency(limit)}`;
  }
}

/** Salva despesa (nova ou edição) */
function salvarDespesa() {
  const id        = document.getElementById('despesaId').value;
  const data      = document.getElementById('despesaData').value;
  const descricao = document.getElementById('despesaDescricao').value.trim();
  const valor     = parseFloat(document.getElementById('despesaValor').value);
  const tipo      = document.getElementById('despesaTipo').value;
  const categoria = document.getElementById('despesaCategoria').value;

  if (!data || !descricao || !valor || valor <= 0) {
    showToast('Preencha todos os campos obrigatórios.', 'error');
    return;
  }

  if (id) {
    const idx = AppState.despesas.findIndex(d => d.id === id);
    if (idx !== -1) {
      AppState.despesas[idx] = { id, data, descricao, valor, tipo, categoria };
    }
    showToast('Despesa atualizada!', 'success');
  } else {
    AppState.despesas.push({ id: genId(), data, descricao, valor, tipo, categoria });
    showToast('Despesa adicionada!', 'success');
  }

  saveToStorage(STORAGE_KEYS.despesas, AppState.despesas);
  closeModal('modalDespesa');
  populateMonthFilters();
  renderPage(getActivePage());
}

/** Abre modal de edição de despesa */
function editDespesa(id) {
  const desp = AppState.despesas.find(d => d.id === id);
  if (!desp) return;

  document.getElementById('despesaId').value          = desp.id;
  document.getElementById('despesaData').value        = desp.data;
  document.getElementById('despesaDescricao').value   = desp.descricao;
  document.getElementById('despesaValor').value       = desp.valor;
  document.getElementById('despesaTipo').value        = desp.tipo;
  document.getElementById('despesaCategoria').value   = desp.categoria;
  document.getElementById('modalDespesaTitle').textContent = 'Editar Despesa';

  openModal('modalDespesa');
}

/** Exclui despesa */
function deleteDespesa(id) {
  if (!confirm('Excluir esta despesa?')) return;
  AppState.despesas = AppState.despesas.filter(d => d.id !== id);
  saveToStorage(STORAGE_KEYS.despesas, AppState.despesas);
  showToast('Despesa excluída.', 'warning');
  populateMonthFilters();
  renderPage(getActivePage());
}

/* ===========================================================
   7. METAS
=========================================================== */

/** Renderiza cards de metas */
function renderMetas() {
  const grid = document.getElementById('metasGrid');

  if (AppState.metas.length === 0) {
    grid.innerHTML = `
      <div class="meta-empty">
        <i class="fa-solid fa-bullseye"></i>
        <p>Nenhuma meta criada ainda.</p>
        <p>Clique em "Nova Meta" para começar!</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = AppState.metas.map(meta => {
    const pct      = Math.min((meta.valorAtual / meta.valorAlvo) * 100, 100);
    const diasRestantes = calcDiasRestantes(meta.prazo);
    const complete = pct >= 100;
    const overdue  = diasRestantes < 0 && !complete;
    const fillClass = complete ? 'complete' : (overdue ? 'overdue' : '');

    return `
      <div class="meta-card">
        <div class="meta-card-header">
          <div class="meta-icon-wrap">
            <i class="fa-solid ${meta.icone || 'fa-bullseye'}"></i>
          </div>
          <div class="meta-actions">
            <button class="btn-edit" onclick="atualizarProgressoMeta('${meta.id}')">
              <i class="fa-solid fa-plus"></i>
            </button>
            <button class="btn-edit" onclick="editMeta('${meta.id}')">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button class="btn-danger" onclick="deleteMeta('${meta.id}')">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>

        <div class="meta-name">${meta.nome}</div>
        <div class="meta-deadline">
          <i class="fa-regular fa-calendar"></i>
          Prazo: ${formatDate(meta.prazo)}
          ${overdue ? '<span style="color:var(--red)"> — Prazo vencido</span>' : ''}
          ${complete ? '<span style="color:var(--green)"> ✓ Concluída!</span>' : ''}
        </div>

        <div class="meta-values">
          <div class="meta-current">
            <span>Acumulado</span>
            <strong>${formatCurrency(meta.valorAtual)}</strong>
          </div>
          <div>
            <div class="meta-pct">${pct.toFixed(1)}%</div>
            <div class="meta-target">de ${formatCurrency(meta.valorAlvo)}</div>
          </div>
        </div>

        <div class="meta-progress-bar">
          <div class="meta-progress-fill ${fillClass}" style="width:${pct}%"></div>
        </div>

        <div class="meta-days">
          ${complete
            ? '🎉 Meta alcançada!'
            : diasRestantes >= 0
              ? `${diasRestantes} dia(s) restante(s)`
              : `${Math.abs(diasRestantes)} dia(s) em atraso`
          }
        </div>
      </div>
    `;
  }).join('');
}

/** Calcula dias restantes até o prazo */
function calcDiasRestantes(prazo) {
  const hoje  = new Date();
  const alvo  = new Date(prazo + 'T00:00:00');
  hoje.setHours(0,0,0,0);
  return Math.round((alvo - hoje) / 86400000);
}

/** Salva meta (nova ou edição) */
function salvarMeta() {
  const id          = document.getElementById('metaId').value;
  const nome        = document.getElementById('metaNome').value.trim();
  const valorAlvo   = parseFloat(document.getElementById('metaValorAlvo').value);
  const valorAtual  = parseFloat(document.getElementById('metaValorAtual').value) || 0;
  const prazo       = document.getElementById('metaPrazo').value;
  const icone       = document.getElementById('metaIcone').value;

  if (!nome || !valorAlvo || valorAlvo <= 0 || !prazo) {
    showToast('Preencha todos os campos obrigatórios.', 'error');
    return;
  }

  if (id) {
    const idx = AppState.metas.findIndex(m => m.id === id);
    if (idx !== -1) {
      AppState.metas[idx] = { id, nome, valorAlvo, valorAtual, prazo, icone };
    }
    showToast('Meta atualizada!', 'success');
  } else {
    AppState.metas.push({ id: genId(), nome, valorAlvo, valorAtual, prazo, icone });
    showToast('Meta criada!', 'success');
  }

  saveToStorage(STORAGE_KEYS.metas, AppState.metas);
  closeModal('modalMeta');
  renderMetas();
  renderMetasMini();
}

/** Abre modal de edição de meta */
function editMeta(id) {
  const meta = AppState.metas.find(m => m.id === id);
  if (!meta) return;

  document.getElementById('metaId').value            = meta.id;
  document.getElementById('metaNome').value          = meta.nome;
  document.getElementById('metaValorAlvo').value     = meta.valorAlvo;
  document.getElementById('metaValorAtual').value    = meta.valorAtual;
  document.getElementById('metaPrazo').value         = meta.prazo;
  document.getElementById('metaIcone').value         = meta.icone;
  document.getElementById('modalMetaTitle').textContent = 'Editar Meta';

  openModal('modalMeta');
}

/** Exclui meta */
function deleteMeta(id) {
  if (!confirm('Excluir esta meta?')) return;
  AppState.metas = AppState.metas.filter(m => m.id !== id);
  saveToStorage(STORAGE_KEYS.metas, AppState.metas);
  showToast('Meta excluída.', 'warning');
  renderMetas();
  renderMetasMini();
}

/** Abre modal para atualizar progresso de uma meta */
function atualizarProgressoMeta(id) {
  const meta = AppState.metas.find(m => m.id === id);
  if (!meta) return;

  document.getElementById('progressMetaId').value = id;
  document.getElementById('progressValor').value  = meta.valorAtual;

  openModal('modalMetaProgress');
}

/** Salva atualização de progresso da meta */
function salvarProgressoMeta() {
  const id         = document.getElementById('progressMetaId').value;
  const novoValor  = parseFloat(document.getElementById('progressValor').value) || 0;
  const idx        = AppState.metas.findIndex(m => m.id === id);

  if (idx !== -1) {
    AppState.metas[idx].valorAtual = novoValor;
    saveToStorage(STORAGE_KEYS.metas, AppState.metas);
    showToast('Progresso atualizado!', 'success');
    closeModal('modalMetaProgress');
    renderMetas();
    renderMetasMini();
  }
}

/** Renderiza mini-lista de metas no dashboard */
function renderMetasMini() {
  const list = document.getElementById('metasMiniList');

  if (AppState.metas.length === 0) {
    list.innerHTML = '<li class="insight-empty">Nenhuma meta criada.</li>';
    return;
  }

  const top5 = AppState.metas.slice(0, 5);

  list.innerHTML = top5.map(meta => {
    const pct = Math.min((meta.valorAtual / meta.valorAlvo) * 100, 100);
    return `
      <li class="meta-mini-item">
        <div class="meta-mini-header">
          <span class="meta-mini-name">
            <i class="fa-solid ${meta.icone}"></i> ${meta.nome}
          </span>
          <span class="meta-mini-pct">${pct.toFixed(1)}%</span>
        </div>
        <div class="meta-mini-bar">
          <div class="meta-mini-bar-fill" style="width:${pct}%"></div>
        </div>
      </li>
    `;
  }).join('');
}

/* ===========================================================
   8. RELATÓRIOS
=========================================================== */

/** Renderiza relatório anual */
function renderRelatorios(year) {
  const mesesData = MESES.map((nome, m) => {
    const rec  = filterByPeriod(AppState.receitas, m, year);
    const desp = filterByPeriod(AppState.despesas, m, year);
    const totalRec  = sumValues(rec);
    const totalDesp = sumValues(desp);
    const econ = totalRec - totalDesp;
    const taxa = totalRec > 0 ? ((econ / totalRec) * 100) : 0;
    return { nome, totalRec, totalDesp, econ, taxa };
  });

  // KPIs anuais
  const anualRec  = mesesData.reduce((a, m) => a + m.totalRec, 0);
  const anualDesp = mesesData.reduce((a, m) => a + m.totalDesp, 0);
  const anualEcon = anualRec - anualDesp;
  const mesesComDados = mesesData.filter(m => m.totalRec > 0 || m.totalDesp > 0);
  const mediaTaxa = mesesComDados.length > 0
    ? mesesComDados.reduce((a, m) => a + m.taxa, 0) / mesesComDados.length
    : 0;

  document.getElementById('relTotalReceitas').textContent  = formatCurrency(anualRec);
  document.getElementById('relTotalDespesas').textContent  = formatCurrency(anualDesp);
  document.getElementById('relEconomiaTotal').textContent  = formatCurrency(anualEcon);
  document.getElementById('relTaxaMedia').textContent      = `${mediaTaxa.toFixed(1)}%`;

  // Tabela mensal
  const tbody = document.getElementById('tbodyRelatorio');
  tbody.innerHTML = mesesData.map(({ nome, totalRec, totalDesp, econ, taxa }) => {
    let statusClass, statusIcon;
    if (taxa >= 20) { statusClass = 'status-ok';   statusIcon = '✅'; }
    else if (taxa > 0) { statusClass = 'status-warn'; statusIcon = '⚠️'; }
    else             { statusClass = 'status-bad';  statusIcon = '🔴'; }

    return `
      <tr>
        <td><strong>${nome}</strong></td>
        <td class="valor-receita">${formatCurrency(totalRec)}</td>
        <td class="valor-despesa">${formatCurrency(totalDesp)}</td>
        <td style="color:${econ >= 0 ? 'var(--green)' : 'var(--red)'};font-weight:600">
          ${formatCurrency(econ)}
        </td>
        <td>${taxa.toFixed(1)}%</td>
        <td>
          <span class="status-badge ${statusClass}">
            ${statusIcon} ${taxa >= 20 ? 'Ideal' : taxa > 0 ? 'Regular' : 'Crítico'}
          </span>
        </td>
      </tr>
    `;
  }).join('');

  // Gráficos
  renderChartAnual(mesesData);
  renderChartRanking(year);
  renderChartPrevisao(mesesData);
}

/* ===========================================================
   9. INTELIGÊNCIA FINANCEIRA
=========================================================== */

/** Gera insights automáticos baseados nos dados */
function renderInsights(receitas, despesas, totalRec, totalDesp, taxaEcon, month, year) {
  const list = document.getElementById('insightList');
  const insights = [];

  // Sem dados
  if (receitas.length === 0 && despesas.length === 0) {
    list.innerHTML = '<li class="insight-empty">Adicione transações para gerar análises.</li>';
    return;
  }

  // Taxa de economia
  if (taxaEcon >= 30) {
    insights.push({ type: 'positive', icon: 'fa-thumbs-up', msg: `🎉 Excelente! Você economizou ${taxaEcon.toFixed(1)}% da sua receita este mês.` });
  } else if (taxaEcon >= 20) {
    insights.push({ type: '', icon: 'fa-chart-line', msg: `📊 Boa taxa de economia: ${taxaEcon.toFixed(1)}%. Meta recomendada: 20%+.` });
  } else if (taxaEcon > 0) {
    insights.push({ type: 'warning', icon: 'fa-triangle-exclamation', msg: `⚠️ Sua taxa de economia está baixa: ${taxaEcon.toFixed(1)}%. Tente chegar a 20%.` });
  } else if (totalRec > 0) {
    insights.push({ type: 'negative', icon: 'fa-circle-exclamation', msg: `🔴 Deficit! Você gastou mais do que ganhou este mês.` });
  }

  // Analisa categoria mais cara vs mês anterior
  const catAtual = groupByCategory(despesas);
  const mesAnterior = month === 0 ? 11 : month - 1;
  const anoAnterior = month === 0 ? year - 1 : year;
  const despesasAntes = filterByPeriod(AppState.despesas, mesAnterior, anoAnterior);
  const catAnterior   = groupByCategory(despesasAntes);

  Object.entries(catAtual).forEach(([cat, valor]) => {
    if (catAnterior[cat]) {
      const diff = ((valor - catAnterior[cat]) / catAnterior[cat]) * 100;
      if (diff > 25) {
        insights.push({ type: 'negative', icon: 'fa-arrow-up', msg: `📈 ${cat}: gasto ${diff.toFixed(0)}% maior que o mês anterior.` });
      }
    }
  });

  // Despesas fixas vs variáveis
  const fixas    = despesas.filter(d => d.tipo === 'Fixa');
  const totFixas = sumValues(fixas);
  if (totalRec > 0 && totFixas > 0) {
    const pctFix = (totFixas / totalRec) * 100;
    if (pctFix > 50) {
      insights.push({ type: 'warning', icon: 'fa-house', msg: `🏠 Despesas fixas comprometem ${pctFix.toFixed(0)}% da renda. Considere revisar contratos.` });
    }
  }

  // Maior categoria
  const maisCara = Object.entries(catAtual).sort((a,b) => b[1]-a[1])[0];
  if (maisCara) {
    const pctCat = totalDesp > 0 ? (maisCara[1] / totalDesp) * 100 : 0;
    insights.push({ type: pctCat > 40 ? 'warning' : '', icon: 'fa-tag', msg: `🏷️ "${maisCara[0]}" é seu maior gasto: ${formatCurrency(maisCara[1])} (${pctCat.toFixed(0)}% das despesas).` });
  }

  // Limite mensal
  if (AppState.limiteMensal > 0) {
    const pctLim = (totalDesp / AppState.limiteMensal) * 100;
    if (pctLim > 100) {
      insights.push({ type: 'negative', icon: 'fa-ban', msg: `🚫 Limite mensal ultrapassado em ${(pctLim - 100).toFixed(0)}%.` });
    } else if (pctLim > 80) {
      insights.push({ type: 'warning', icon: 'fa-triangle-exclamation', msg: `⚠️ Você usou ${pctLim.toFixed(0)}% do seu limite mensal.` });
    }
  }

  if (insights.length === 0) {
    list.innerHTML = '<li class="insight-empty">Tudo certo! Continue monitorando suas finanças.</li>';
    return;
  }

  list.innerHTML = insights.map(ins => `
    <li class="${ins.type}">
      <i class="fa-solid ${ins.icon}"></i>
      <span>${ins.msg}</span>
    </li>
  `).join('');
}

/** Renderiza ranking de maiores gastos no dashboard */
function renderRankingDashboard(despesas) {
  const list = document.getElementById('rankingList');

  if (despesas.length === 0) {
    list.innerHTML = '<li class="insight-empty">Nenhuma despesa registrada.</li>';
    return;
  }

  const grupos = groupByCategory(despesas);
  const sorted = Object.entries(grupos).sort((a,b) => b[1]-a[1]).slice(0, 5);
  const max    = sorted[0]?.[1] || 1;

  list.innerHTML = sorted.map(([cat, val], i) => `
    <li class="ranking-item">
      <div class="ranking-pos">${i + 1}</div>
      <div class="ranking-bar-wrap">
        <div class="ranking-label">${cat}</div>
        <div class="ranking-bar">
          <div class="ranking-bar-fill" style="width:${(val/max)*100}%"></div>
        </div>
      </div>
      <div class="ranking-val">${formatCurrency(val)}</div>
    </li>
  `).join('');
}

/* ===========================================================
   10. GRÁFICOS (Chart.js)
=========================================================== */

// Instâncias dos gráficos (para destruir e recriar)
const Charts = {};

/** Configurações padrão de cores para Chart.js */
function getChartDefaults() {
  const isDark = document.documentElement.dataset.theme !== 'light';
  return {
    gridColor:  isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)',
    textColor:  isDark ? '#94a3b8' : '#64748b',
    bgColor:    isDark ? '#1e2433' : '#ffffff'
  };
}

/** Destrói gráfico existente antes de recriar */
function destroyChart(key) {
  if (Charts[key]) {
    Charts[key].destroy();
    delete Charts[key];
  }
}

/** Gráfico de linha: evolução financeira (últimos 6 meses) */
function renderChartEvolucao(month, year) {
  destroyChart('evolucao');

  const labels  = [];
  const recData = [];
  const desData = [];
  const econData= [];

  for (let i = 5; i >= 0; i--) {
    let m = month - i;
    let y = year;
    if (m < 0) { m += 12; y -= 1; }

    labels.push(`${MESES[m].slice(0,3)}/${y}`);

    const rec  = filterByPeriod(AppState.receitas, m, y);
    const desp = filterByPeriod(AppState.despesas, m, y);
    const tRec  = sumValues(rec);
    const tDesp = sumValues(desp);

    recData.push(tRec);
    desData.push(tDesp);
    econData.push(tRec - tDesp);
  }

  const { gridColor, textColor } = getChartDefaults();
  const ctx = document.getElementById('chartEvolucao').getContext('2d');

  Charts.evolucao = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Receitas',
          data: recData,
          borderColor: '#00d68f',
          backgroundColor: 'rgba(0,214,143,0.08)',
          borderWidth: 2.5,
          pointBackgroundColor: '#00d68f',
          pointRadius: 4,
          pointHoverRadius: 6,
          tension: 0.4,
          fill: true
        },
        {
          label: 'Despesas',
          data: desData,
          borderColor: '#ff4d6a',
          backgroundColor: 'rgba(255,77,106,0.08)',
          borderWidth: 2.5,
          pointBackgroundColor: '#ff4d6a',
          pointRadius: 4,
          pointHoverRadius: 6,
          tension: 0.4,
          fill: true
        },
        {
          label: 'Economia',
          data: econData,
          borderColor: '#4d9fff',
          backgroundColor: 'rgba(77,159,255,0.05)',
          borderWidth: 2,
          pointBackgroundColor: '#4d9fff',
          pointRadius: 3,
          pointHoverRadius: 5,
          tension: 0.4,
          borderDash: [4, 4]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1e2433',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          titleColor: '#e8eaf0',
          bodyColor: '#94a3b8',
          callbacks: {
            label: ctx => `${ctx.dataset.label}: ${formatCurrency(ctx.parsed.y)}`
          }
        }
      },
      scales: {
        x: {
          grid: { color: gridColor },
          ticks: { color: textColor, font: { size: 11 } }
        },
        y: {
          grid: { color: gridColor },
          ticks: {
            color: textColor,
            font: { size: 11 },
            callback: v => formatCurrency(v)
          }
        }
      }
    }
  });
}

/** Gráfico de donut: distribuição de gastos por categoria */
function renderChartCategorias(despesas) {
  destroyChart('categorias');

  const grupos = groupByCategory(despesas);
  const labels = Object.keys(grupos);
  const values = Object.values(grupos);
  const colors = labels.map(l => CATEGORY_COLORS[l] || '#64748b');
  const total  = values.reduce((a, v) => a + v, 0);

  // Legend customizada
  const legendEl = document.getElementById('chartCategoriasLegend');
  legendEl.innerHTML = labels.map((l, i) => `
    <div class="donut-legend-item">
      <span class="donut-legend-label">
        <span class="donut-legend-dot" style="background:${colors[i]}"></span>
        ${l}
      </span>
      <span class="donut-legend-value">${total > 0 ? ((values[i]/total)*100).toFixed(0) : 0}%</span>
    </div>
  `).join('');

  if (labels.length === 0) {
    legendEl.innerHTML = '<div class="insight-empty">Sem despesas no período.</div>';
    return;
  }

  const ctx = document.getElementById('chartCategorias').getContext('2d');

  Charts.categorias = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors,
        borderColor: 'transparent',
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1e2433',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          titleColor: '#e8eaf0',
          bodyColor: '#94a3b8',
          callbacks: {
            label: ctx => `${ctx.label}: ${formatCurrency(ctx.parsed)} (${total > 0 ? ((ctx.parsed/total)*100).toFixed(1) : 0}%)`
          }
        }
      }
    }
  });
}

/** Gráfico de barras: resumo anual nos relatórios */
function renderChartAnual(mesesData) {
  destroyChart('anual');

  const { gridColor, textColor } = getChartDefaults();
  const ctx = document.getElementById('chartAnual').getContext('2d');

  Charts.anual = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: mesesData.map(m => m.nome.slice(0, 3)),
      datasets: [
        {
          label: 'Receitas',
          data: mesesData.map(m => m.totalRec),
          backgroundColor: 'rgba(0,214,143,0.75)',
          borderRadius: 4,
          borderSkipped: false
        },
        {
          label: 'Despesas',
          data: mesesData.map(m => m.totalDesp),
          backgroundColor: 'rgba(255,77,106,0.75)',
          borderRadius: 4,
          borderSkipped: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: textColor, font: { size: 11 }, boxWidth: 12 }
        },
        tooltip: {
          backgroundColor: '#1e2433',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          titleColor: '#e8eaf0',
          bodyColor: '#94a3b8',
          callbacks: {
            label: ctx => `${ctx.dataset.label}: ${formatCurrency(ctx.parsed.y)}`
          }
        }
      },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: textColor } },
        y: {
          grid: { color: gridColor },
          ticks: {
            color: textColor,
            callback: v => formatCurrency(v)
          }
        }
      }
    }
  });
}

/** Gráfico de barras horizontal: ranking por categoria (anual) */
function renderChartRanking(year) {
  destroyChart('ranking');

  // Agrega despesas de todos os meses do ano
  const todas = AppState.despesas.filter(d => {
    const dt = new Date(d.data + 'T00:00:00');
    return dt.getFullYear() === year;
  });

  const grupos = groupByCategory(todas);
  const sorted = Object.entries(grupos).sort((a,b) => b[1]-a[1]).slice(0, 8);

  const { gridColor, textColor } = getChartDefaults();
  const ctx = document.getElementById('chartRanking').getContext('2d');

  Charts.ranking = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sorted.map(([cat]) => cat),
      datasets: [{
        label: 'Total gasto',
        data: sorted.map(([,val]) => val),
        backgroundColor: sorted.map(([cat]) => CATEGORY_COLORS[cat] || '#64748b'),
        borderRadius: 4,
        borderSkipped: false
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1e2433',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          titleColor: '#e8eaf0',
          bodyColor: '#94a3b8',
          callbacks: {
            label: ctx => formatCurrency(ctx.parsed.x)
          }
        }
      },
      scales: {
        x: {
          grid: { color: gridColor },
          ticks: { color: textColor, callback: v => formatCurrency(v) }
        },
        y: { grid: { display: false }, ticks: { color: textColor } }
      }
    }
  });
}

/** Gráfico de linha: previsão dos próximos 3 meses (média móvel) */
function renderChartPrevisao(mesesData) {
  destroyChart('previsao');

  // Usa média dos meses com dados como base de previsão
  const comDados = mesesData.filter(m => m.totalRec > 0 || m.totalDesp > 0);

  const avgRec  = comDados.length ? comDados.reduce((a,m) => a + m.totalRec, 0)  / comDados.length : 0;
  const avgDesp = comDados.length ? comDados.reduce((a,m) => a + m.totalDesp, 0) / comDados.length : 0;

  // Últimos 3 meses reais + 3 meses previsão
  const mesesReais = mesesData.slice(-3);
  const hoje = new Date();
  const previsaoLabels = [];
  const previsaoRec   = [];
  const previsaoDesp  = [];

  for (let i = 1; i <= 3; i++) {
    const d = new Date(hoje.getFullYear(), hoje.getMonth() + i, 1);
    previsaoLabels.push(`${MESES[d.getMonth()].slice(0,3)} (prev.)`);
    // Aplica crescimento conservador de 2% ao mês
    previsaoRec.push(Math.round(avgRec  * Math.pow(1.02, i)));
    previsaoDesp.push(Math.round(avgDesp * Math.pow(1.015, i)));
  }

  const allLabels = [
    ...mesesReais.map(m => m.nome.slice(0,3)),
    ...previsaoLabels
  ];

  const { gridColor, textColor } = getChartDefaults();
  const ctx = document.getElementById('chartPrevisao').getContext('2d');

  Charts.previsao = new Chart(ctx, {
    type: 'line',
    data: {
      labels: allLabels,
      datasets: [
        {
          label: 'Receita (real)',
          data: [...mesesReais.map(m => m.totalRec), null, null, null],
          borderColor: '#00d68f',
          borderWidth: 2.5,
          pointRadius: 4,
          tension: 0.4
        },
        {
          label: 'Receita (prev.)',
          data: [...mesesReais.map(m => null), avgRec, ...previsaoRec],
          borderColor: '#00d68f',
          borderWidth: 2,
          borderDash: [5,5],
          pointRadius: 3,
          tension: 0.4
        },
        {
          label: 'Despesa (real)',
          data: [...mesesReais.map(m => m.totalDesp), null, null, null],
          borderColor: '#ff4d6a',
          borderWidth: 2.5,
          pointRadius: 4,
          tension: 0.4
        },
        {
          label: 'Despesa (prev.)',
          data: [...mesesReais.map(m => null), avgDesp, ...previsaoDesp],
          borderColor: '#ff4d6a',
          borderWidth: 2,
          borderDash: [5,5],
          pointRadius: 3,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      spanGaps: false,
      plugins: {
        legend: {
          labels: { color: textColor, font: { size: 10 }, boxWidth: 10 }
        },
        tooltip: {
          backgroundColor: '#1e2433',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          titleColor: '#e8eaf0',
          bodyColor: '#94a3b8',
          callbacks: {
            label: ctx => ctx.parsed.y !== null ? `${ctx.dataset.label}: ${formatCurrency(ctx.parsed.y)}` : ''
          }
        }
      },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: textColor } },
        y: {
          grid: { color: gridColor },
          ticks: { color: textColor, callback: v => formatCurrency(v) }
        }
      }
    }
  });
}

/** Atualiza todos os gráficos ao trocar tema */
function updateChartsTheme() {
  const page = getActivePage();
  renderPage(page);
}

/* ===========================================================
   11. EXPORTAÇÃO
=========================================================== */

/** Exporta dados como CSV */
function exportCSV() {
  const { year } = getSelectedPeriod();

  const receitasCSV = [
    ['Tipo','Data','Descrição','Categoria','Valor'],
    ...AppState.receitas
      .filter(r => new Date(r.data + 'T00:00:00').getFullYear() === year)
      .map(r => ['Receita', r.data, `"${r.descricao}"`, r.categoria, r.valor.toFixed(2)])
  ];

  const despesasCSV = [
    ['Tipo','Data','Descrição','Categoria','Tipo Despesa','Valor'],
    ...AppState.despesas
      .filter(d => new Date(d.data + 'T00:00:00').getFullYear() === year)
      .map(d => ['Despesa', d.data, `"${d.descricao}"`, d.categoria, d.tipo, d.valor.toFixed(2)])
  ];

  const content = [
    `# FinFamília - Exportação ${year}`,
    '',
    '## RECEITAS',
    ...receitasCSV.map(r => r.join(',')),
    '',
    '## DESPESAS',
    ...despesasCSV.map(r => r.join(','))
  ].join('\n');

  downloadFile(`finfamilia_${year}.csv`, content, 'text/csv');
  showToast(`CSV exportado para ${year}!`, 'success');
}

/** Exporta dados como JSON */
function exportJSON() {
  const data = {
    exportDate: new Date().toISOString(),
    receitas:   AppState.receitas,
    despesas:   AppState.despesas,
    metas:      AppState.metas,
    limiteMensal: AppState.limiteMensal
  };

  downloadFile('finfamilia_backup.json', JSON.stringify(data, null, 2), 'application/json');
  showToast('JSON exportado com sucesso!', 'success');
}

/** Cria e dispara download de arquivo */
function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ===========================================================
   12. DADOS DE DEMONSTRAÇÃO
=========================================================== */

/** Popula dados de exemplo para demonstração */
function loadDemoData() {
  if (AppState.receitas.length > 0 || AppState.despesas.length > 0) return;

  const agora = new Date();
  const y = agora.getFullYear();
  const m = String(agora.getMonth() + 1).padStart(2, '0');
  const mp = String(agora.getMonth()).padStart(2, '0'); // mês anterior

  // Receitas
  const recDemo = [
    { id: genId(), data: `${y}-${m}-05`, descricao: 'Salário Mensal', valor: 6500, categoria: 'Salário' },
    { id: genId(), data: `${y}-${m}-10`, descricao: 'Freelance Design', valor: 1200, categoria: 'Freelance' },
    { id: genId(), data: `${y}-${m}-15`, descricao: 'Dividendos', valor: 350, categoria: 'Investimentos' },
    { id: genId(), data: `${y}-${mp}-05`, descricao: 'Salário Mensal', valor: 6500, categoria: 'Salário' },
    { id: genId(), data: `${y}-${mp}-20`, descricao: 'Bônus Trimestral', valor: 2000, categoria: 'Extra' },
  ];

  // Despesas
  const desDemo = [
    { id: genId(), data: `${y}-${m}-01`, descricao: 'Aluguel', valor: 1800, tipo: 'Fixa', categoria: 'Moradia' },
    { id: genId(), data: `${y}-${m}-03`, descricao: 'Supermercado', valor: 650, tipo: 'Variável', categoria: 'Alimentação' },
    { id: genId(), data: `${y}-${m}-05`, descricao: 'Combustível', valor: 280, tipo: 'Variável', categoria: 'Transporte' },
    { id: genId(), data: `${y}-${m}-07`, descricao: 'Academia', valor: 120, tipo: 'Fixa', categoria: 'Saúde' },
    { id: genId(), data: `${y}-${m}-10`, descricao: 'Netflix + Streaming', valor: 85, tipo: 'Fixa', categoria: 'Lazer' },
    { id: genId(), data: `${y}-${m}-12`, descricao: 'Restaurante', valor: 190, tipo: 'Variável', categoria: 'Alimentação' },
    { id: genId(), data: `${y}-${m}-15`, descricao: 'Internet + Celular', valor: 180, tipo: 'Fixa', categoria: 'Serviços' },
    { id: genId(), data: `${y}-${m}-18`, descricao: 'Roupas', valor: 320, tipo: 'Variável', categoria: 'Vestuário' },
    { id: genId(), data: `${y}-${mp}-01`, descricao: 'Aluguel', valor: 1800, tipo: 'Fixa', categoria: 'Moradia' },
    { id: genId(), data: `${y}-${mp}-05`, descricao: 'Supermercado', valor: 590, tipo: 'Variável', categoria: 'Alimentação' },
    { id: genId(), data: `${y}-${mp}-08`, descricao: 'Combustível', valor: 250, tipo: 'Variável', categoria: 'Transporte' },
    { id: genId(), data: `${y}-${mp}-20`, descricao: 'Farmácia', valor: 145, tipo: 'Variável', categoria: 'Saúde' },
  ];

  // Metas
  const metasDemo = [
    { id: genId(), nome: 'Reserva de Emergência', valorAlvo: 20000, valorAtual: 8500, prazo: `${y+1}-06-30`, icone: 'fa-shield-halved' },
    { id: genId(), nome: 'Viagem Europa', valorAlvo: 15000, valorAtual: 3200, prazo: `${y+2}-01-31`, icone: 'fa-plane' },
    { id: genId(), nome: 'Entrada Apartamento', valorAlvo: 50000, valorAtual: 12000, prazo: `${y+3}-12-31`, icone: 'fa-house' },
  ];

  AppState.receitas     = recDemo;
  AppState.despesas     = desDemo;
  AppState.metas        = metasDemo;
  AppState.limiteMensal = 5000;

  saveToStorage(STORAGE_KEYS.receitas, AppState.receitas);
  saveToStorage(STORAGE_KEYS.despesas, AppState.despesas);
  saveToStorage(STORAGE_KEYS.metas,    AppState.metas);
  localStorage.setItem(STORAGE_KEYS.limite, AppState.limiteMensal);
}

/* ===========================================================
   13. INICIALIZAÇÃO & EVENT LISTENERS
=========================================================== */

/** Configura todos os event listeners */
function setupEventListeners() {

  // Navegação sidebar
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(item.dataset.page);
    });
  });

  // Toggle sidebar mobile
  const sidebar        = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const menuToggle     = document.getElementById('menuToggle');

  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    sidebarOverlay.classList.toggle('open');
  });

  sidebarOverlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('open');
  });

  // Toggle tema
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  // Seletor de período global → re-renderiza
  document.getElementById('globalMonth').addEventListener('change', () => renderPage(getActivePage()));
  document.getElementById('globalYear').addEventListener('change',  () => renderPage(getActivePage()));

  // Botão de atualização
  document.getElementById('refreshBtn').addEventListener('click', () => {
    renderPage(getActivePage());
    showToast('Dashboard atualizado!', 'info');
  });

  // ─── MODAIS: fechar ao clicar no X ou fora ───────────────
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });

  // ─── RECEITAS ────────────────────────────────────────────
  document.getElementById('btnNovaReceita').addEventListener('click', () => {
    document.getElementById('receitaId').value          = '';
    document.getElementById('receitaData').value        = todayISO();
    document.getElementById('receitaDescricao').value   = '';
    document.getElementById('receitaValor').value       = '';
    document.getElementById('receitaCategoria').value   = 'Salário';
    document.getElementById('modalReceitaTitle').textContent = 'Nova Receita';
    openModal('modalReceita');
  });

  document.getElementById('btnSalvarReceita').addEventListener('click', salvarReceita);

  document.getElementById('filtroReceitaMes').addEventListener('change',      () => renderReceitas());
  document.getElementById('filtroReceitaCategoria').addEventListener('change', () => renderReceitas());

  // ─── DESPESAS ────────────────────────────────────────────
  document.getElementById('btnNovaDespesa').addEventListener('click', () => {
    document.getElementById('despesaId').value          = '';
    document.getElementById('despesaData').value        = todayISO();
    document.getElementById('despesaDescricao').value   = '';
    document.getElementById('despesaValor').value       = '';
    document.getElementById('despesaTipo').value        = 'Variável';
    document.getElementById('despesaCategoria').value   = 'Alimentação';
    document.getElementById('modalDespesaTitle').textContent = 'Nova Despesa';
    openModal('modalDespesa');
  });

  document.getElementById('btnSalvarDespesa').addEventListener('click', salvarDespesa);

  document.getElementById('filtroDesMes').addEventListener('change',      () => renderDespesas());
  document.getElementById('filtroDesCategoria').addEventListener('change', () => renderDespesas());
  document.getElementById('filtroDesTipo').addEventListener('change',      () => renderDespesas());

  // Definir limite
  document.getElementById('btnSetLimit').addEventListener('click', () => {
    document.getElementById('limitValor').value = AppState.limiteMensal || '';
    openModal('modalLimit');
  });

  document.getElementById('btnSalvarLimit').addEventListener('click', () => {
    const val = parseFloat(document.getElementById('limitValor').value) || 0;
    AppState.limiteMensal = val;
    localStorage.setItem(STORAGE_KEYS.limite, val);
    closeModal('modalLimit');
    showToast(val > 0 ? `Limite definido: ${formatCurrency(val)}` : 'Limite desativado.', 'success');
    renderPage(getActivePage());
  });

  // ─── METAS ───────────────────────────────────────────────
  document.getElementById('btnNovaMeta').addEventListener('click', () => {
    document.getElementById('metaId').value         = '';
    document.getElementById('metaNome').value       = '';
    document.getElementById('metaValorAlvo').value  = '';
    document.getElementById('metaValorAtual').value = '0';
    document.getElementById('metaPrazo').value      = '';
    document.getElementById('metaIcone').value      = 'fa-bullseye';
    document.getElementById('modalMetaTitle').textContent = 'Nova Meta Financeira';
    openModal('modalMeta');
  });

  document.getElementById('btnSalvarMeta').addEventListener('click', salvarMeta);

  document.getElementById('btnSalvarProgress').addEventListener('click', salvarProgressoMeta);

  // ─── RELATÓRIOS ──────────────────────────────────────────
  document.getElementById('btnExportCSV').addEventListener('click',  exportCSV);
  document.getElementById('btnExportJSON').addEventListener('click', exportJSON);

  // Tecla Escape fecha modais
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(m => {
        m.classList.remove('open');
      });
    }
  });
}

/** Cria o overlay da sidebar para mobile dinamicamente */
function createSidebarOverlay() {
  const el = document.createElement('div');
  el.id        = 'sidebarOverlay';
  el.className = 'sidebar-overlay';
  document.body.appendChild(el);
}

/** Inicialização principal do sistema */
function init() {
  // Carrega dados
  loadFromStorage();

  // Carrega dados demo se não houver dados
  loadDemoData();

  // Aplica tema
  applyTheme();

  // Setup UI
  populateYearSelector();
  setCurrentMonth();
  createSidebarOverlay();
  populateMonthFilters();

  // Registra eventos
  setupEventListeners();

  // Renderiza dashboard inicial
  renderPage('dashboard');

  console.log('✅ FinFamília carregado com sucesso!');
}

// Inicia quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', init);
