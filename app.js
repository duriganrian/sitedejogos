const privilegedRoles = ["CEO", "Diretor", "Gerente Geral"];

const modules = [
  { id: "executivo", name: "Presidência e diretoria", area: "Estratégia", permissions: ["CEO", "Diretor", "Gerente Geral"], description: "Indicadores financeiros, aprovações estratégicas, metas e auditoria de todos os departamentos." },
  { id: "recepcao", name: "Recepção", area: "Atendimento", permissions: ["Recepcionista", "CEO", "Diretor", "Gerente Geral"], description: "Controle de visitantes, entregas, ligações, crachás provisórios e comunicação com setores internos." },
  { id: "chao-fabrica", name: "Chão de fábrica", area: "Produção", permissions: ["Supervisor de Produção", "Operador", "CEO", "Diretor", "Gerente Geral"], description: "Ordens de produção, apontamentos, refugo, paradas, segurança e rastreabilidade por lote." },
  { id: "pcp", name: "PCP", area: "Planejamento", permissions: ["Analista PCP", "CEO", "Diretor", "Gerente Geral"], description: "Programação de produção, carga máquina, prazos, prioridades e necessidade de matéria-prima." },
  { id: "engenharia", name: "Engenharia", area: "Projetos", permissions: ["Engenheiro", "CEO", "Diretor", "Gerente Geral"], description: "Desenhos técnicos, fichas de processo, alterações de produto, roteiros e controle de revisões." },
  { id: "ferramentaria", name: "Ferramentaria", area: "Moldes", permissions: ["Ferramenteiro", "CEO", "Diretor", "Gerente Geral"], description: "Moldes, modelos, manutenção preventiva, solicitações de ajuste e histórico de vida útil." },
  { id: "manutencao", name: "Manutenção", area: "Ativos", permissions: ["Técnico de Manutenção", "CEO", "Diretor", "Gerente Geral"], description: "OS corretivas, preventivas, calibração, paradas críticas e peças sobressalentes." },
  { id: "qualidade", name: "Qualidade", area: "Inspeção", permissions: ["Inspetor de Qualidade", "CEO", "Diretor", "Gerente Geral"], description: "Planos de inspeção, não conformidades, certificados, ações corretivas e liberação final." },
  { id: "rh", name: "Recursos Humanos", area: "Pessoas", permissions: ["Analista RH", "CEO", "Diretor", "Gerente Geral"], description: "Admissão, ponto, treinamentos, férias, EPIs, avaliações e documentos de colaboradores." },
  { id: "ti", name: "TI", area: "Tecnologia", permissions: ["Analista TI", "CEO", "Diretor", "Gerente Geral"], description: "Chamados, ativos, acessos, redes, backups, segurança da informação e integração de sistemas." },
  { id: "vendas", name: "Vendas", area: "Comercial", permissions: ["Vendedor", "CEO", "Diretor", "Gerente Geral"], description: "Clientes, propostas, pedidos, margem, funil comercial, forecast e pós-venda." },
  { id: "compras", name: "Compras e fornecedores", area: "Suprimentos", permissions: ["Comprador", "CEO", "Diretor", "Gerente Geral"], description: "Cotações, pedidos de compra, homologação de fornecedores, prazos e custos." },
  { id: "prestadores", name: "Prestadores de serviço", area: "Terceiros", permissions: ["Prestador", "Recepcionista", "CEO", "Diretor", "Gerente Geral"], description: "Cadastro, documentação, integrações, contratos, acesso à planta e validade de certificados." },
  { id: "financeiro", name: "Financeiro", area: "Controladoria", permissions: ["Financeiro", "CEO", "Diretor", "Gerente Geral"], description: "Contas a pagar e receber, centro de custo, fluxo de caixa, impostos e relatórios gerenciais." }
];

const users = [
  { id: "ceo", name: "Carlos Moreno", role: "CEO", department: "Presidência" },
  { id: "diretora", name: "Helena Moreno", role: "Diretor", department: "Diretoria industrial" },
  { id: "gerente", name: "Rafael Almeida", role: "Gerente Geral", department: "Operações" },
  { id: "recepcao", name: "Bianca Souza", role: "Recepcionista", department: "Recepção" },
  { id: "producao", name: "Marcos Lima", role: "Supervisor de Produção", department: "Chão de fábrica" },
  { id: "operador", name: "João Batista", role: "Operador", department: "Chão de fábrica" },
  { id: "pcp", name: "Aline Rocha", role: "Analista PCP", department: "PCP" },
  { id: "engenharia", name: "Bruno Teixeira", role: "Engenheiro", department: "Engenharia" },
  { id: "ferramentaria", name: "Paulo Mendes", role: "Ferramenteiro", department: "Ferramentaria" },
  { id: "manutencao", name: "Daniel Costa", role: "Técnico de Manutenção", department: "Manutenção" },
  { id: "qualidade", name: "Carla Nunes", role: "Inspetor de Qualidade", department: "Qualidade" },
  { id: "rh", name: "Fernanda Dias", role: "Analista RH", department: "RH" },
  { id: "ti", name: "Lucas Martins", role: "Analista TI", department: "TI" },
  { id: "vendas", name: "Patrícia Gomes", role: "Vendedor", department: "Vendas" },
  { id: "compras", name: "Sérgio Vieira", role: "Comprador", department: "Compras" },
  { id: "prestador", name: "Oficina Alfa", role: "Prestador", department: "Serviços externos" },
  { id: "financeiro", name: "Mônica Freitas", role: "Financeiro", department: "Financeiro" }
];

const defaultRecords = [
  { id: 1, title: "Liberar lote FM-2487 para inspeção dimensional", area: "Qualidade", priority: "Alta", status: "Aberto" },
  { id: 2, title: "Comprar liga metálica para programação da semana", area: "Compras", priority: "Média", status: "Em andamento" },
  { id: 3, title: "Trocar rolamento da linha de acabamento", area: "Manutenção", priority: "Alta", status: "Aberto" },
  { id: 4, title: "Cadastrar integração de prestador de moldes", area: "Prestadores de serviço", priority: "Baixa", status: "Concluído" }
];

let currentUser = null;
let selectedModuleId = "visao-geral";
let records = JSON.parse(localStorage.getItem("moreno-records")) || defaultRecords;

const loginScreen = document.querySelector("#login-screen");
const appShell = document.querySelector("#app-shell");
const userSelect = document.querySelector("#user-select");
const passwordInput = document.querySelector("#password");
const loginButton = document.querySelector("#login-button");
const loginError = document.querySelector("#login-error");
const logoutButton = document.querySelector("#logout-button");
const moduleNav = document.querySelector("#module-nav");
const moduleList = document.querySelector("#module-list");
const moduleFilter = document.querySelector("#module-filter");
const recordFilter = document.querySelector("#record-filter");
const recordForm = document.querySelector("#record-form");
const recordTitle = document.querySelector("#record-title");
const recordArea = document.querySelector("#record-area");
const recordPriority = document.querySelector("#record-priority");
const recordTable = document.querySelector("#record-table");

const hasFullAccess = (user) => privilegedRoles.includes(user.role);
const allowedModules = (user) => modules.filter((module) => hasFullAccess(user) || module.permissions.includes(user.role));
const initials = (name) => name.split(" ").slice(0, 2).map((part) => part[0]).join("");

function boot() {
  userSelect.innerHTML = users.map((user) => `<option value="${user.id}">${user.name} — ${user.role} (${user.department})</option>`).join("");
  recordArea.innerHTML = modules.map((module) => `<option value="${module.name}">${module.name}</option>`).join("");
  loginButton.addEventListener("click", login);
  logoutButton.addEventListener("click", logout);
  moduleFilter.addEventListener("input", renderModules);
  recordFilter.addEventListener("input", renderRecords);
  recordForm.addEventListener("submit", createRecord);
}

function login() {
  const user = users.find((item) => item.id === userSelect.value);

  if (passwordInput.value !== "moreno123") {
    loginError.textContent = "Senha incorreta. Use moreno123 neste protótipo.";
    return;
  }

  currentUser = user;
  selectedModuleId = "visao-geral";
  loginError.textContent = "";
  loginScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
  renderApp();
}

function logout() {
  currentUser = null;
  appShell.classList.add("hidden");
  loginScreen.classList.remove("hidden");
}

function renderApp() {
  document.querySelector("#welcome-title").textContent = `Olá, ${currentUser.name}`;
  document.querySelector("#access-summary").textContent = hasFullAccess(currentUser)
    ? "Acesso completo: gestão estratégica, relatórios, CRUD, filtros e notificações de todas as áreas."
    : `Acesso direcionado ao cargo de ${currentUser.role}, com módulos essenciais para ${currentUser.department}.`;
  document.querySelector("#profile-initials").textContent = initials(currentUser.name);
  document.querySelector("#profile-name").textContent = currentUser.name;
  document.querySelector("#profile-role").textContent = `${currentUser.role} · ${currentUser.department}`;
  recordArea.innerHTML = allowedModules(currentUser).map((module) => `<option value="${module.name}">${module.name}</option>`).join("");
  renderNavigation();
  renderKpis();
  renderModules();
  renderNotifications();
  renderRecords();
}

function renderNavigation() {
  const navigationItems = [{ id: "visao-geral", name: "Visão geral" }, ...allowedModules(currentUser)];
  moduleNav.innerHTML = navigationItems.map((item) => `<button class="nav-button ${item.id === selectedModuleId ? "active" : ""}" data-module="${item.id}">${item.name}</button>`).join("");

  moduleNav.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedModuleId = button.dataset.module;
      renderNavigation();
      renderModules();
    });
  });
}

function renderKpis() {
  const accessCount = allowedModules(currentUser).length;
  const openRecords = visibleRecords().filter((record) => record.status !== "Concluído").length;
  const kpis = [
    { label: "Módulos acessíveis", value: accessCount },
    { label: "Registros visíveis", value: visibleRecords().length },
    { label: "Pendências abertas", value: openRecords },
    { label: "Nível de acesso", value: hasFullAccess(currentUser) ? "Total" : "Setorial" }
  ];

  document.querySelector("#kpi-grid").innerHTML = kpis.map((kpi) => `<article class="kpi-card"><strong>${kpi.value}</strong><span>${kpi.label}</span></article>`).join("");
}

function renderModules() {
  const query = moduleFilter.value.toLowerCase();
  const source = selectedModuleId === "visao-geral"
    ? allowedModules(currentUser)
    : allowedModules(currentUser).filter((module) => module.id === selectedModuleId);
  const filteredModules = source.filter((module) => `${module.name} ${module.area} ${module.description}`.toLowerCase().includes(query));

  document.querySelector("#module-title").textContent = selectedModuleId === "visao-geral" ? "Visão geral" : filteredModules[0]?.name || "Módulo";
  moduleList.innerHTML = filteredModules.map((module) => `
    <article class="module-card">
      <small>${module.area}</small>
      <h4>${module.name}</h4>
      <p>${module.description}</p>
      <footer>${module.permissions.slice(0, 5).map((permission) => `<span class="permission-tag">${permission}</span>`).join("")}</footer>
    </article>
  `).join("") || `<p>Nenhum módulo encontrado para este filtro.</p>`;
}

function renderNotifications() {
  const notifications = allowedModules(currentUser).slice(0, 5).map((module, index) => ({
    title: `${module.name}: ${index % 2 === 0 ? "ação pendente" : "novo acompanhamento"}`,
    description: module.id === "executivo" ? "Relatório consolidado aguardando validação da diretoria." : `Existe movimentação recente na área de ${module.area.toLowerCase()}.`,
    time: `${index + 1} min atrás`
  }));

  document.querySelector("#notification-count").textContent = notifications.length;
  document.querySelector("#notifications").innerHTML = notifications.map((notification) => `
    <article class="notification-card">
      <small>${notification.time}</small>
      <h4>${notification.title}</h4>
      <p>${notification.description}</p>
    </article>
  `).join("");
}

function visibleRecords() {
  if (hasFullAccess(currentUser)) {
    return records;
  }

  const userModuleNames = allowedModules(currentUser).map((module) => module.name);
  return records.filter((record) => userModuleNames.includes(record.area));
}

function renderRecords() {
  const query = recordFilter.value.toLowerCase();
  const filteredRecords = visibleRecords().filter((record) => `${record.title} ${record.area} ${record.priority} ${record.status}`.toLowerCase().includes(query));

  recordTable.innerHTML = filteredRecords.map((record) => `
    <tr>
      <td>${record.title}</td>
      <td>${record.area}</td>
      <td>${record.priority}</td>
      <td>${record.status}</td>
      <td>
        <div class="action-row">
          <button class="action-button" data-action="status" data-id="${record.id}">Status</button>
          <button class="action-button" data-action="edit" data-id="${record.id}">Editar</button>
          <button class="action-button danger" data-action="delete" data-id="${record.id}">Excluir</button>
        </div>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="5">Nenhum registro encontrado.</td></tr>`;

  recordTable.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => mutateRecord(Number(button.dataset.id), button.dataset.action));
  });
  renderKpis();
}

function createRecord(event) {
  event.preventDefault();
  records = [
    ...records,
    { id: Date.now(), title: recordTitle.value, area: recordArea.value, priority: recordPriority.value, status: "Aberto" }
  ];
  persistRecords();
  recordForm.reset();
  renderRecords();
}

function mutateRecord(id, action) {
  if (action === "delete") {
    records = records.filter((record) => record.id !== id);
  }

  if (action === "status") {
    records = records.map((record) => record.id === id ? { ...record, status: nextStatus(record.status) } : record);
  }

  if (action === "edit") {
    const record = records.find((item) => item.id === id);
    const updatedTitle = window.prompt("Atualize o título do registro", record.title);
    if (updatedTitle) {
      records = records.map((item) => item.id === id ? { ...item, title: updatedTitle } : item);
    }
  }

  persistRecords();
  renderRecords();
}

function nextStatus(status) {
  const flow = ["Aberto", "Em andamento", "Concluído"];
  return flow[(flow.indexOf(status) + 1) % flow.length];
}

function persistRecords() {
  localStorage.setItem("moreno-records", JSON.stringify(records));
}

boot();
