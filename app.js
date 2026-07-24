/* ==========================================================================
   EduConecta - Sistema de Gestão e Ocorrências Escolares
   Lógica Interativa dos 4 Perfis & Gerenciador de Estado
   ========================================================================== */

// 1. Estado Global da Aplicação
const appState = {
  currentRole: 'aluno', // 'aluno', 'professor', 'coordenacao', 'pais'
  activeTab: 'home',
  deviceMode: 'mobile',
  
  // Aluno Selecionado no Protótipo
  student: {
    id: "ALU-1042",
    name: "Lucas Mendes",
    grade: "2º Ano A - Ensino Médio",
    guardian: "Roberto Mendes",
    overallAvg: 8.4,
    absenceRate: "4%",
    totalAbsences: 6,
    
    // Boletim Escolar por Bimestre
    grades: [
      { subject: "Matemática", b1: 8.5, b2: 9.0, b3: 7.5, b4: 8.8, status: "Aprovado" },
      { subject: "Língua Portuguesa", b1: 8.0, b2: 8.5, b3: 8.2, b4: 8.5, status: "Aprovado" },
      { subject: "Física", b1: 7.0, b2: 6.5, b3: 8.0, b4: 7.8, status: "Aprovado" },
      { subject: "Química", b1: 9.0, b2: 8.8, b3: 9.2, b4: 9.5, status: "Aprovado" },
      { subject: "História", b1: 8.5, b2: 7.8, b3: 8.0, b4: 8.4, status: "Aprovado" }
    ],
    
    // Ocorrências Disciplinares e Elogios
    occurrences: [
      {
        id: 1,
        type: "Advertência",
        badgeClass: "badge-warning",
        title: "Uso indevido do celular na aula de Física",
        date: "14/05/2026",
        issuedBy: "Prof. Carlos Silva",
        description: "Aluno utilizando o aparelho celular durante a explicação do conteúdo. Equipamento recolhido e entregue à coordenação."
      },
      {
        id: 2,
        type: "Elogio Formal",
        badgeClass: "badge-success",
        title: "Destaque na Feira de Ciências",
        date: "28/04/2026",
        issuedBy: "Coordenação Pedagógica",
        description: "Parabéns ao aluno pela apresentação impecável do projeto de energias renováveis."
      },
      {
        id: 3,
        type: "Falta Injustificada",
        badgeClass: "badge-danger",
        title: "Ausência no 1º tempo (Matemática)",
        date: "02/04/2026",
        issuedBy: "Secretaria Escolar",
        description: "Chegada com 35 minutos de atraso à primeira aula."
      }
    ],

    // Tarefas e Deveres de Casa
    homeworks: [
      {
        id: 101,
        subject: "Matemática",
        title: "Exercícios sobre Matrizes (Pág. 142)",
        dueDate: "24/07/2026",
        status: "Pendente",
        badgeClass: "badge-warning"
      },
      {
        id: 102,
        subject: "Física",
        title: "Relatório de Laboratório de Termodinâmica",
        dueDate: "26/07/2026",
        status: "Pendente",
        badgeClass: "badge-warning"
      },
      {
        id: 103,
        subject: "História",
        title: "Resumo do Capítulo 4 - Revolução Industrial",
        dueDate: "18/07/2026",
        status: "Entregue",
        badgeClass: "badge-success"
      }
    ],

    // Passeios e Eventos Escolares
    trips: [
      {
        id: 201,
        title: "Visita Técnica ao Museu de Astronomia",
        date: "15/08/2026",
        price: "R$ 45,00",
        description: "Passeio pedagógico com observação no planetário e oficinas práticas.",
        authorized: false
      }
    ]
  },

  // Alunos da Turma do Professor
  classStudents: [
    { id: "ALU-1042", name: "Lucas Mendes", status: "present" },
    { id: "ALU-1043", name: "Ana Clara Souza", status: "present" },
    { id: "ALU-1044", name: "Beatriz Oliveira", status: "absent" },
    { id: "ALU-1045", name: "Gabriel Santos", status: "present" },
    { id: "ALU-1046", name: "Matheus Henrique", status: "present" }
  ],

  // Base Completa de Alunos para Busca da Coordenação
  allStudents: [
    {
      id: "ALU-1042",
      name: "Lucas Mendes",
      grade: "2º Ano A",
      guardian: "Roberto Mendes (11 98888-1234)",
      avg: 8.4,
      absences: 6,
      status: "Regular",
      statusClass: "badge-success",
      occurrencesCount: 2
    },
    {
      id: "ALU-1043",
      name: "Ana Clara Souza",
      grade: "2º Ano A",
      guardian: "Mariana Souza (11 97777-5678)",
      avg: 9.1,
      absences: 2,
      status: "Destaque",
      statusClass: "badge-success",
      occurrencesCount: 0
    },
    {
      id: "ALU-1044",
      name: "Beatriz Oliveira",
      grade: "2º Ano A",
      guardian: "Fernanda Oliveira (11 96666-4321)",
      avg: 5.2,
      absences: 14,
      status: "Risco Pedagógico",
      statusClass: "badge-danger",
      occurrencesCount: 4
    },
    {
      id: "ALU-1045",
      name: "Gabriel Santos",
      grade: "2º Ano A",
      guardian: "Paulo Santos (11 95555-8765)",
      avg: 7.8,
      absences: 4,
      status: "Regular",
      statusClass: "badge-success",
      occurrencesCount: 1
    },
    {
      id: "ALU-1046",
      name: "Matheus Henrique",
      grade: "2º Ano A",
      guardian: "Carla Henrique (11 94444-9988)",
      avg: 6.8,
      absences: 9,
      status: "Atenção (Faltas)",
      statusClass: "badge-warning",
      occurrencesCount: 2
    }
  ],
  searchQuery: '',

  // Lista de Notificações Push
  notifications: [
    {
      id: 1,
      type: "warning",
      title: "Nova Advertência Registrada",
      body: "Coordenação: Advertência sobre uso do celular na aula de Física.",
      time: "Há 2 horas"
    },
    {
      id: 2,
      type: "info",
      title: "Novo Dever de Casa: Matemática",
      body: "Prof. Carlos: Exercícios de Matrizes para dia 24/07.",
      time: "Ontem às 16:30"
    },
    {
      id: 3,
      type: "success",
      title: "Autorização de Passeio Disponível",
      body: "Novo passeio cadastrado: Visita ao Museu de Astronomia.",
      time: "19/07/2026"
    }
  ]
};

// 2. Inicialização da Aplicação
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  renderApp();
  updateTime();
  setInterval(updateTime, 30000);
});

// Atualiza o relógio do simulador
function updateTime() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const timeEl = document.getElementById("phone-time");
  if (timeEl) timeEl.innerText = timeStr;
}

// 3. Gerenciador de Eventos
function setupEventListeners() {
  // Troca de Perfis
  document.querySelectorAll(".role-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const role = e.currentTarget.dataset.role;
      switchRole(role);
    });
  });

  // Alternador de Tela (Mobile vs Desktop)
  const btnMobile = document.getElementById("btn-device-mobile");
  const btnDesktop = document.getElementById("btn-device-desktop");
  const viewport = document.getElementById("app-viewport");

  btnMobile.addEventListener("click", () => {
    viewport.classList.remove("device-desktop");
    viewport.classList.add("device-mobile");
    btnMobile.classList.add("active");
    btnDesktop.classList.remove("active");
    appState.deviceMode = "mobile";
  });

  btnDesktop.addEventListener("click", () => {
    viewport.classList.remove("device-mobile");
    viewport.classList.add("device-desktop");
    btnDesktop.classList.add("active");
    btnMobile.classList.remove("active");
    appState.deviceMode = "desktop";
  });

  // Notificações Drawer
  const btnNotifs = document.getElementById("btn-toggle-notifs");
  const closeNotifBtn = document.getElementById("close-notif-btn");
  const drawer = document.getElementById("notif-drawer");

  btnNotifs.addEventListener("click", () => drawer.classList.toggle("open"));
  closeNotifBtn.addEventListener("click", () => drawer.classList.remove("open"));
}

// Troca o Perfil Ativo
function switchRole(role) {
  appState.currentRole = role;
  appState.activeTab = 'home'; // reseta para aba inicial
  
  // Atualiza os botões ativos
  document.querySelectorAll(".role-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.role === role);
  });

  // Atualiza a barra de banner
  const banner = document.getElementById("role-indicator");
  const title = document.getElementById("role-banner-title");
  
  const roleTitles = {
    aluno: "Ambiente do Aluno • Lucas Mendes (2º Ano A)",
    professor: "Ambiente do Professor • Prof. Carlos Silva (Matemática)",
    coordenacao: "Ambiente da Coordenação • Dra. Márcia Oliveira",
    pais: "Ambiente dos Pais • Resp. por Lucas Mendes"
  };

  banner.style.background = `var(--role-${role})`;
  title.innerText = roleTitles[role];

  renderApp();
  triggerToast(`Perfil alterado para: ${role.toUpperCase()}`, 'info');
}

// 4. Renderização do Aplicativo
function renderApp() {
  renderNav();
  renderContent();
  renderNotifications();
  lucide.createIcons();
}

// Renderiza a Barra de Navegação Inferior (Muda conforme o Perfil)
function renderNav() {
  const nav = document.getElementById("bottom-nav");
  let html = '';

  if (appState.currentRole === 'aluno' || appState.currentRole === 'pais') {
    html = `
      <div class="nav-item ${appState.activeTab === 'home' ? 'active' : ''}" onclick="setTab('home')">
        <i data-lucide="home"></i>
        <span>Início</span>
      </div>
      <div class="nav-item ${appState.activeTab === 'boletim' ? 'active' : ''}" onclick="setTab('boletim')">
        <i data-lucide="award"></i>
        <span>Boletim</span>
      </div>
      <div class="nav-item ${appState.activeTab === 'ocorrencias' ? 'active' : ''}" onclick="setTab('ocorrencias')">
        <i data-lucide="shield-alert"></i>
        <span>Ocorrências</span>
      </div>
      <div class="nav-item ${appState.activeTab === 'tarefas' ? 'active' : ''}" onclick="setTab('tarefas')">
        <i data-lucide="calendar"></i>
        <span>Tarefas</span>
      </div>
      <div class="nav-item ${appState.activeTab === 'passeios' ? 'active' : ''}" onclick="setTab('passeios')">
        <i data-lucide="compass"></i>
        <span>Passeios</span>
      </div>
    `;
  } else if (appState.currentRole === 'professor') {
    html = `
      <div class="nav-item ${appState.activeTab === 'home' ? 'active' : ''}" onclick="setTab('home')">
        <i data-lucide="layout-dashboard"></i>
        <span>Painel</span>
      </div>
      <div class="nav-item ${appState.activeTab === 'chamada' ? 'active' : ''}" onclick="setTab('chamada')">
        <i data-lucide="user-check"></i>
        <span>Fazer Chamada</span>
      </div>
      <div class="nav-item ${appState.activeTab === 'notas' ? 'active' : ''}" onclick="setTab('notas')">
        <i data-lucide="edit-3"></i>
        <span>Lançar Notas</span>
      </div>
      <div class="nav-item ${appState.activeTab === 'postar_tarefa' ? 'active' : ''}" onclick="setTab('postar_tarefa')">
        <i data-lucide="plus-circle"></i>
        <span>Nova Tarefa</span>
      </div>
    `;
  } else if (appState.currentRole === 'coordenacao') {
    html = `
      <div class="nav-item ${appState.activeTab === 'home' ? 'active' : ''}" onclick="setTab('home')">
        <i data-lucide="pie-chart"></i>
        <span>Visão Geral</span>
      </div>
      <div class="nav-item ${appState.activeTab === 'gestao_ocorrencias' ? 'active' : ''}" onclick="setTab('gestao_ocorrencias')">
        <i data-lucide="alert-triangle"></i>
        <span>Registrar Ocorrência</span>
      </div>
      <div class="nav-item ${appState.activeTab === 'gestao_passeios' ? 'active' : ''}" onclick="setTab('gestao_passeios')">
        <i data-lucide="bus"></i>
        <span>Novo Passeio</span>
      </div>
      <div class="nav-item ${appState.activeTab === 'boletim' ? 'active' : ''}" onclick="setTab('boletim')">
        <i data-lucide="users"></i>
        <span>Buscar Aluno</span>
      </div>
    `;
  }

  nav.innerHTML = html;
}

function setTab(tab) {
  appState.activeTab = tab;
  renderApp();
}

// Renderiza o Conteúdo Principal conforme o Perfil e Aba Ativa
function renderContent() {
  const content = document.getElementById("app-content");
  const role = appState.currentRole;
  const tab = appState.activeTab;

  let html = '';

  // -------------------------------------------------------------
  // PERFIL 1: ALUNO OU PERFIL 4: PAIS (Visões idênticas / complementares)
  // -------------------------------------------------------------
  if (role === 'aluno' || role === 'pais') {
    
    if (tab === 'home') {
      html = `
        <!-- Card de Boas-Vindas & Status -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">
              <i data-lucide="graduation-cap"></i>
              <span>${role === 'pais' ? 'Painel do Responsável' : 'Meu Desempenho Escolar'}</span>
            </div>
            <span class="badge badge-info">${appState.student.grade}</span>
          </div>
          <p style="font-size: 0.85rem; color: var(--text-muted);">
            ${role === 'pais' ? `Acompanhando o desenvolvimento escolar do filho <strong>${appState.student.name}</strong>` : `Olá, <strong>${appState.student.name}</strong>! Confira suas últimas atualizações.`}
          </p>

          <div class="stats-grid">
            <div class="stat-box">
              <span class="stat-label">Média Geral</span>
              <span class="stat-value success">${appState.student.overallAvg}</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Faltas no Ano</span>
              <span class="stat-value warning">${appState.student.totalAbsences} aula(s)</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Ocorrências</span>
              <span class="stat-value danger">${appState.student.occurrences.length} registradas</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Tarefas Pendentes</span>
              <span class="stat-value info">${appState.student.homeworks.filter(h => h.status === 'Pendente').length} dever(es)</span>
            </div>
          </div>
        </div>

        <!-- Alerta de Notificação Recente -->
        <div class="card" style="border-left: 4px solid var(--warning);">
          <div class="card-header">
            <div class="card-title" style="color: var(--warning);">
              <i data-lucide="bell"></i> Último Aviso Importante
            </div>
            <span class="badge badge-warning">Ação Requerida</span>
          </div>
          <p class="item-desc">
            ${appState.student.occurrences[0].type}: ${appState.student.occurrences[0].title} (${appState.student.occurrences[0].date})
          </p>
        </div>

        <!-- Próximos Deveres de Casa -->
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="book-open"></i> Próximos Deveres de Casa</div>
            <button class="btn-secondary" onclick="setTab('tarefas')">Ver Todos</button>
          </div>
          ${appState.student.homeworks.map(hw => `
            <div class="item-card">
              <div class="item-header">
                <span class="item-title">${hw.title}</span>
                <span class="badge ${hw.badgeClass}">${hw.status}</span>
              </div>
              <div class="item-sub">Matéria: ${hw.subject} • Entrega até: <strong>${hw.dueDate}</strong></div>
            </div>
          `).join('')}
        </div>
      `;
    } 
    else if (tab === 'boletim') {
      html = `
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="award"></i> Boletim Escolar 2026</div>
            <span class="badge badge-success">Ano Letivo em Andamento</span>
          </div>
          <div class="table-container">
            <table class="custom-table">
              <thead>
                <tr>
                  <th>Disciplina</th>
                  <th>1ºB</th>
                  <th>2ºB</th>
                  <th>3ºB</th>
                  <th>4ºB</th>
                  <th>Situação</th>
                </tr>
              </thead>
              <tbody>
                ${appState.student.grades.map(g => `
                  <tr>
                    <td><strong>${g.subject}</strong></td>
                    <td>${g.b1}</td>
                    <td>${g.b2}</td>
                    <td>${g.b3}</td>
                    <td>${g.b4}</td>
                    <td><span class="badge badge-success">${g.status}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
    else if (tab === 'ocorrencias') {
      html = `
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="shield-alert"></i> Histórico de Ocorrências & Faltas</div>
            <span class="badge badge-danger">${appState.student.occurrences.length} Ocorrências</span>
          </div>
          ${appState.student.occurrences.map(occ => `
            <div class="item-card">
              <div class="item-header">
                <span class="item-title">${occ.title}</span>
                <span class="badge ${occ.badgeClass}">${occ.type}</span>
              </div>
              <div class="item-sub">Emitido por: ${occ.issuedBy} • Data: ${occ.date}</div>
              <p class="item-desc">${occ.description}</p>
            </div>
          `).join('')}
        </div>
      `;
    }
    else if (tab === 'tarefas') {
      html = `
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="calendar"></i> Agenda de Atividades e Deveres</div>
          </div>
          ${appState.student.homeworks.map(hw => `
            <div class="item-card">
              <div class="item-header">
                <span class="item-title">${hw.title}</span>
                <span class="badge ${hw.badgeClass}">${hw.status}</span>
              </div>
              <div class="item-sub">Matéria: ${hw.subject} • Data de Entrega: ${hw.dueDate}</div>
            </div>
          `).join('')}
        </div>
      `;
    }
    else if (tab === 'passeios') {
      html = `
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="compass"></i> Passeios & Eventos Escolares</div>
          </div>
          ${appState.student.trips.map(trip => `
            <div class="item-card">
              <div class="item-header">
                <span class="item-title">${trip.title}</span>
                <span class="badge ${trip.authorized ? 'badge-success' : 'badge-warning'}">
                  ${trip.authorized ? 'Autorizado pelos Pais' : 'Pendente de Autorização'}
                </span>
              </div>
              <div class="item-sub">Data do Evento: ${trip.date} • Valor: ${trip.price}</div>
              <p class="item-desc">${trip.description}</p>
              
              ${role === 'pais' && !trip.authorized ? `
                <button class="btn-primary" style="margin-top: 8px;" onclick="authorizeTrip(${trip.id})">
                  <i data-lucide="check-circle-2"></i> Assinar Autorização Digital dos Pais
                </button>
              ` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  // -------------------------------------------------------------
  // PERFIL 2: PROFESSOR
  // -------------------------------------------------------------
  else if (role === 'professor') {
    
    if (tab === 'home' || tab === 'chamada') {
      html = `
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="user-check"></i> Controle de Frequência (Chamada)</div>
            <span class="badge badge-info">2º Ano A - Matemática</span>
          </div>

          <p style="font-size: 0.82rem; color: var(--text-muted);">
            Selecione o status de presença dos alunos para a aula de hoje (${new Date().toLocaleDateString()}):
          </p>

          <div class="table-container">
            <table class="custom-table">
              <thead>
                <tr>
                  <th>Aluno</th>
                  <th>Presença</th>
                </tr>
              </thead>
              <tbody>
                ${appState.classStudents.map(st => `
                  <tr>
                    <td><strong>${st.name}</strong> <br><small style="color: var(--text-muted);">${st.id}</small></td>
                    <td>
                      <div class="attendance-toggle-group">
                        <button class="attendance-btn present ${st.status === 'present' ? 'active' : ''}" onclick="toggleAttendance('${st.id}', 'present')">P</button>
                        <button class="attendance-btn absent ${st.status === 'absent' ? 'active' : ''}" onclick="toggleAttendance('${st.id}', 'absent')">F</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <button class="btn-primary" onclick="saveAttendance()">
            <i data-lucide="save"></i> Registrar Chamada no Sistema
          </button>
        </div>
      `;
    }
    else if (tab === 'notas') {
      html = `
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="edit-3"></i> Lançamento de Notas Bimestrais</div>
            <span class="badge badge-info">Matemática</span>
          </div>
          
          <div class="form-group">
            <label class="form-label">Selecione o Aluno:</label>
            <select class="form-select" id="grade-student-select">
              <option value="Lucas Mendes">Lucas Mendes (2º Ano A)</option>
              <option value="Ana Clara">Ana Clara Souza (2º Ano A)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Nota do 4º Bimestre:</label>
            <input type="number" class="form-input" id="grade-input-val" step="0.1" value="8.8" placeholder="0.0 a 10.0">
          </div>

          <button class="btn-primary" onclick="updateGrade()">
            <i data-lucide="check"></i> Atualizar Boletim do Aluno
          </button>
        </div>
      `;
    }
    else if (tab === 'postar_tarefa') {
      html = `
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="plus-circle"></i> Postar Novo Dever de Casa</div>
          </div>

          <div class="form-group">
            <label class="form-label">Título da Atividade:</label>
            <input type="text" class="form-input" id="hw-title" placeholder="Ex: Exercícios Pág. 80">
          </div>

          <div class="form-group">
            <label class="form-label">Data de Entrega:</label>
            <input type="date" class="form-input" id="hw-date" value="2026-07-28">
          </div>

          <button class="btn-primary" onclick="postHomework()">
            <i data-lucide="send"></i> Publicar e Enviar Notificação aos Alunos e Pais
          </button>
        </div>
      `;
    }
  }

  // -------------------------------------------------------------
  // PERFIL 3: COORDENAÇÃO
  // -------------------------------------------------------------
  else if (role === 'coordenacao') {
    
    if (tab === 'home') {
      html = `
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="pie-chart"></i> Painel Geral da Coordenação</div>
            <span class="badge badge-success">Escola Conectada</span>
          </div>

          <div class="stats-grid">
            <div class="stat-box">
              <span class="stat-label">Total de Alunos</span>
              <span class="stat-value info">480</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Frequência Média</span>
              <span class="stat-value success">94.2%</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Ocorrências Mês</span>
              <span class="stat-value warning">12</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Em Risco Pedagógico</span>
              <span class="stat-value danger">5 alunos</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="list"></i> Útimos Registros no Sistema</div>
          </div>
          <div class="item-card">
            <div class="item-header">
              <span class="item-title">Lucas Mendes (2º Ano A)</span>
              <span class="badge badge-warning">Advertência</span>
            </div>
            <p class="item-desc">Uso indevido do celular durante a prova de Física.</p>
          </div>
        </div>
      `;
    }
    else if (tab === 'gestao_ocorrencias') {
      html = `
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="alert-triangle"></i> Registrar Nova Ocorrência Disciplinar</div>
          </div>

          <div class="form-group">
            <label class="form-label">Aluno:</label>
            <input type="text" class="form-input" value="Lucas Mendes (2º Ano A)" readonly>
          </div>

          <div class="form-group">
            <label class="form-label">Tipo de Ocorrência:</label>
            <select class="form-select" id="occ-type">
              <option value="Advertência Verbal">Advertência Verbal</option>
              <option value="Advertência Escrita">Advertência Escrita</option>
              <option value="Suspensão (1 dia)">Suspensão (1 dia)</option>
              <option value="Elogio Formal">Elogio Formal</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Descrição Detalhada:</label>
            <textarea class="form-textarea" id="occ-desc" rows="3" placeholder="Descreva o motivo da ocorrência..."></textarea>
          </div>

          <button class="btn-primary" onclick="createOccurrence()">
            <i data-lucide="shield-alert"></i> Emitir Ocorrência & Notificar Pais
          </button>
        </div>
      `;
    }
    else if (tab === 'gestao_passeios') {
      html = `
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="bus"></i> Cadastrar Passeio Escolar</div>
          </div>

          <div class="form-group">
            <label class="form-label">Nome do Evento/Passeio:</label>
            <input type="text" class="form-input" id="trip-title" placeholder="Ex: Feira de Tecnologia em SP">
          </div>

          <div class="form-group">
            <label class="form-label">Data e Valor:</label>
            <input type="text" class="form-input" id="trip-details" placeholder="Ex: 20/09/2026 - R$ 50,00">
          </div>

          <button class="btn-primary" onclick="createTrip()">
            <i data-lucide="plus"></i> Lançar Passeio & Disparar Autorizações
          </button>
        </div>
      `;
    }
    else if (tab === 'boletim' || tab === 'busca_aluno') {
      const q = (appState.searchQuery || '').toLowerCase();
      const filtered = appState.allStudents.filter(st =>
        st.name.toLowerCase().includes(q) ||
        st.id.toLowerCase().includes(q) ||
        st.grade.toLowerCase().includes(q)
      );

      html = `
        <div class="card">
          <div class="card-header">
            <div class="card-title"><i data-lucide="users"></i> Prontuário & Busca de Alunos</div>
            <span class="badge badge-info">${filtered.length} aluno(s)</span>
          </div>

          <div class="form-group" style="margin-bottom: 15px;">
            <div style="position: relative;">
              <input type="text" class="form-input" id="student-search-input" 
                     placeholder="Buscar por nome, matrícula ou turma..." 
                     value="${appState.searchQuery || ''}"
                     oninput="handleStudentSearch(this.value)" style="padding-left: 36px;">
              <i data-lucide="search" style="position: absolute; left: 10px; top: 12px; width: 18px; height: 18px; color: var(--text-muted);"></i>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 10px;">
            ${filtered.length === 0 ? `<p style="text-align: center; color: var(--text-muted); padding: 20px;">Nenhum aluno encontrado para "${appState.searchQuery}".</p>` : ''}
            ${filtered.map(st => `
              <div class="item-card" style="border-left: 4px solid ${st.statusClass === 'badge-danger' ? 'var(--danger)' : st.statusClass === 'badge-warning' ? 'var(--warning)' : 'var(--success)'};">
                <div class="item-header">
                  <div>
                    <span class="item-title">${st.name}</span>
                    <small style="color: var(--text-muted); display: block;">${st.id} • ${st.grade}</small>
                  </div>
                  <span class="badge ${st.statusClass}">${st.status}</span>
                </div>
                <div class="item-sub" style="margin-top: 6px;">
                  Média Geral: <strong>${st.avg}</strong> • Faltas: <strong>${st.absences}</strong> • Ocorrências: <strong>${st.occurrencesCount}</strong>
                </div>
                <div class="item-sub" style="color: var(--text-muted); margin-top: 4px;">
                  <i data-lucide="phone" style="width: 12px; height: 12px; display: inline;"></i> Responsável: ${st.guardian}
                </div>
                <div style="margin-top: 10px; display: flex; gap: 8px; flex-wrap: wrap;">
                  <button class="btn-secondary" style="font-size: 0.75rem; padding: 6px 10px;" onclick="viewStudentDetails('${st.id}')">
                    <i data-lucide="file-text"></i> Ver Ficha Completa
                  </button>
                  <button class="btn-primary" style="font-size: 0.75rem; padding: 6px 10px;" onclick="quickOccurForStudent('${st.name}')">
                    <i data-lucide="alert-triangle"></i> Registrar Ocorrência
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  }

  content.innerHTML = html;
}

// 5. Funções de Ação Interativa

// Busca e Ficha de Aluno (Coordenação)
function handleStudentSearch(val) {
  appState.searchQuery = val;
  renderApp();
  const input = document.getElementById("student-search-input");
  if (input) {
    input.focus();
    input.setSelectionRange(val.length, val.length);
  }
}

function viewStudentDetails(studentId) {
  const st = appState.allStudents.find(s => s.id === studentId);
  if (st) {
    triggerToast(`Ficha de ${st.name}: Média ${st.avg} | Faltas: ${st.absences} | Contato: ${st.guardian}`, 'info');
  }
}

function quickOccurForStudent(studentName) {
  appState.activeTab = 'gestao_ocorrencias';
  renderApp();
  triggerToast(`Iniciando ocorrência para o aluno: ${studentName}`, 'warning');
}


// Alternar Presença na Chamada (Professor)
function toggleAttendance(studentId, status) {
  const st = appState.classStudents.find(s => s.id === studentId);
  if (st) {
    st.status = status;
    renderApp();
  }
}

function saveAttendance() {
  triggerToast("Chamada registrada com sucesso no banco de dados!", "success");
}

// Lançamento de Nota (Professor)
function updateGrade() {
  const gradeVal = parseFloat(document.getElementById("grade-input-val").value);
  appState.student.grades[0].b4 = gradeVal; // Atualiza Matemática 4ºB
  
  // Adiciona notificação push
  appState.notifications.unshift({
    id: Date.now(),
    type: "info",
    title: "Nova Nota Lançada",
    body: `Prof. Carlos lançou a nota do 4º Bimestre de Matemática: ${gradeVal}`,
    time: "Agora mesmo"
  });

  renderApp();
  triggerToast(`Nota ${gradeVal} atualizada com sucesso no boletim!`, "success");
}

// Postar Dever de Casa (Professor)
function postHomework() {
  const title = document.getElementById("hw-title").value || "Exercícios de Fixação";
  const date = document.getElementById("hw-date").value || "28/07/2026";

  appState.student.homeworks.unshift({
    id: Date.now(),
    subject: "Matemática",
    title: title,
    dueDate: date,
    status: "Pendente",
    badgeClass: "badge-warning"
  });

  appState.notifications.unshift({
    id: Date.now(),
    type: "info",
    title: "Novo Dever de Casa",
    body: `Matemática: ${title} para o dia ${date}`,
    time: "Agora mesmo"
  });

  renderApp();
  triggerToast("Dever de casa publicado e notificação enviada!", "success");
}

// Criar Ocorrência (Coordenação)
function createOccurrence() {
  const type = document.getElementById("occ-type").value;
  const desc = document.getElementById("occ-desc").value || "Ocorrência registrada pela coordenação pedagógica.";

  appState.student.occurrences.unshift({
    id: Date.now(),
    type: type,
    badgeClass: type.includes("Elogio") ? "badge-success" : "badge-danger",
    title: `${type} Registrada`,
    date: new Date().toLocaleDateString(),
    issuedBy: "Dra. Márcia (Coordenação)",
    description: desc
  });

  appState.notifications.unshift({
    id: Date.now(),
    type: "danger",
    title: `URGENTE: ${type} Emitida`,
    body: desc,
    time: "Agora mesmo"
  });

  renderApp();
  triggerToast(`Ocorrência (${type}) registrada no dossiê do aluno!`, "danger");
}

// Criar Passeio (Coordenação)
function createTrip() {
  const title = document.getElementById("trip-title").value || "Visita Técnica Escolar";
  
  appState.student.trips.unshift({
    id: Date.now(),
    title: title,
    date: "20/09/2026",
    price: "R$ 50,00",
    description: "Passeio pedagógico aprovado pela coordenação.",
    authorized: false
  });

  appState.notifications.unshift({
    id: Date.now(),
    type: "success",
    title: "Novo Passeio Escolar",
    body: `Aberto pedido de autorização para: ${title}`,
    time: "Agora mesmo"
  });

  renderApp();
  triggerToast("Passeio cadastrado e solicitação enviada aos pais!", "success");
}

// Autorizar Passeio (Pais)
function authorizeTrip(tripId) {
  const trip = appState.student.trips.find(t => t.id === tripId);
  if (trip) {
    trip.authorized = true;
    
    appState.notifications.unshift({
      id: Date.now(),
      type: "success",
      title: "Passeio Autorizado",
      body: `Os pais assinaram digitalmente a autorização para: ${trip.title}`,
      time: "Agora mesmo"
    });

    renderApp();
    triggerToast("Autorização assinada digitalmente com sucesso!", "success");
  }
}

// Renderizar Drawer de Notificações
function renderNotifications() {
  const list = document.getElementById("notif-list");
  const count = document.getElementById("bell-count");

  count.innerText = appState.notifications.length;

  list.innerHTML = appState.notifications.map(n => `
    <div class="notif-item ${n.type}">
      <span class="notif-title">${n.title}</span>
      <span class="notif-body">${n.body}</span>
      <span class="notif-time">${n.time}</span>
    </div>
  `).join('');
}

// Disparador de Toasts Instantâneos
function triggerToast(message, type = 'info') {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i data-lucide="${type === 'success' ? 'check-circle' : type === 'danger' ? 'alert-triangle' : 'info'}"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
