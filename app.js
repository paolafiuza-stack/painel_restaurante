// ==========================================================
// 1. DADOS INICIAIS (Seed baseado em clientes.json)
// ==========================================================
const DADOS_INICIAIS = [
  {
    "nome": "eros fiuza",
    "telefone": "21971732973",
    "bairro": "meier",
    "cpf": "19769030767",
    "fonte": "sistema",
    "aceita_promocoes": true,
    "cadastrado_em": "11/11/2026 20:44:10"
  },
  {
    "nome": "marcos paulo",
    "telefone": "21995209557",
    "bairro": "olaria",
    "cpf": "19769038741",
    "fonte": "sistema",
    "aceita_promocoes": true,
    "cadastrado_em": "11/11/2026 20:44:35"
  },
  {
    "nome": "Camila Vasconcelos",
    "telefone": "21988443322",
    "bairro": "Tijuca",
    "cpf": "82425666745",
    "fonte": "sistema",
    "aceita_promocoes": true,
    "cadastrado_em": "15/11/2026 12:15:00"
  },
  {
    "nome": "Rodrigo Mendes",
    "telefone": "21972331100",
    "bairro": "Centro",
    "cpf": "53187642033",
    "fonte": "sistema",
    "aceita_promocoes": false,
    "cadastrado_em": "17/11/2026 19:30:22"
  }
];

const STORAGE_KEY = "eros_restaurante_clientes";
let clientes = [];
let filtroAtual = "todos";
let clienteParaExcluirIndex = -1;

// ==========================================================
// 2. VALIDAÇÃO DE CPF (Implementação idêntica ao validarCPF.py)
// ==========================================================
function validarCPF(cpf) {
  if (!cpf) return null;
  // 1. Limpa o texto: fica só com os números
  const numeros = cpf.replace(/\D/g, "");

  // 2. Precisa ter exatamente 11 dígitos
  if (numeros.length !== 11) {
    return null;
  }

  // 3. Rejeita CPFs com todos os dígitos iguais (111.111.111-11 etc.)
  if (/^(\d)\1{10}$/.test(numeros)) {
    return null;
  }

  // 4. Calcula e confere os dois dígitos verificadores
  for (const posicao of [9, 10]) {
    let soma = 0;
    for (let i = 0; i < posicao; i++) {
      soma += parseInt(numeros[i]) * (posicao + 1 - i);
    }
    const digito = (soma * 10) % 11 % 10;
    if (digito !== parseInt(numeros[posicao])) {
      return null;
    }
  }

  return numeros; // Retorna apenas números quando válido
}

// ==========================================================
// 3. FORMATAÇÃO E MÁSCARAS VISUAIS
// ==========================================================
function formatarCPF(cpf) {
  if (!cpf) return "";
  const d = cpf.toString().replace(/\D/g, "").padStart(11, "0");
  if (d.length !== 11) return cpf;
  return d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}

function formatarTelefone(tel) {
  if (!tel) return "";
  const d = tel.toString().replace(/\D/g, "");
  if (d.length === 11) {
    return d.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  } else if (d.length === 10) {
    return d.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
  }
  return tel;
}

function tratarMascaraCPF(input) {
  let v = input.value.replace(/\D/g, "");
  if (v.length > 11) v = v.substring(0, 11);

  // Aplica a máscara progressiva
  if (v.length > 9) {
    input.value = v.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, "$1.$2.$3-$4");
  } else if (v.length > 6) {
    input.value = v.replace(/(\d{3})(\d{3})(\d{1,3})/, "$1.$2.$3");
  } else if (v.length > 3) {
    input.value = v.replace(/(\d{3})(\d{1,3})/, "$1.$2");
  } else {
    input.value = v;
  }

  // Validação em tempo real
  const feedbackIcon = document.getElementById("cpfFeedbackIcon");
  const statusBadge = document.getElementById("cpfStatusBadge");
  const msg = document.getElementById("cpfValidationMsg");

  if (v.length === 11) {
    const cpfValido = validarCPF(v);
    if (cpfValido) {
      input.classList.remove("border-accent-pink");
      input.classList.add("border-accent-green");
      feedbackIcon.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 text-accent-green"></i>`;
      statusBadge.className = "text-[10px] font-bold text-accent-green";
      statusBadge.textContent = "✓ CPF Válido";
      msg.classList.add("hidden");
    } else {
      input.classList.add("border-accent-pink");
      input.classList.remove("border-accent-green");
      feedbackIcon.innerHTML = `<i data-lucide="alert-circle" class="w-4 h-4 text-accent-pink"></i>`;
      statusBadge.className = "text-[10px] font-bold text-accent-pink";
      statusBadge.textContent = "✗ CPF Inválido";
      msg.textContent = "Dígitos verificadores incorretos segundo a Receita Federal.";
      msg.classList.remove("hidden");
    }
  } else {
    input.classList.remove("border-accent-pink", "border-accent-green");
    feedbackIcon.innerHTML = `<i data-lucide="minus-circle" class="w-4 h-4 text-gray-300"></i>`;
    statusBadge.className = "text-[10px] font-bold text-ink-muted";
    statusBadge.textContent = `${v.length}/11 dígitos`;
    msg.classList.add("hidden");
  }
  lucide.createIcons();
}

function tratarMascaraTelefone(input) {
  let v = input.value.replace(/\D/g, "");
  if (v.length > 11) v = v.substring(0, 11);
  if (v.length > 10) {
    input.value = v.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  } else if (v.length > 5) {
    input.value = v.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
  } else if (v.length > 2) {
    input.value = v.replace(/(\d{2})(\d{0,5})/, "($1) $2");
  } else {
    input.value = v;
  }
}

// ==========================================================
// 4. CARREGAMENTO E PERSISTÊNCIA DOS CLIENTES (metodos.py)
// ==========================================================
async function carregarClientes() {
  let carregouDoServidor = false;

  // Se estiver rodando via servidor HTTP (ex: python server.py)
  if (window.location.protocol.startsWith("http")) {
    try {
      const resp = await fetch("/api/clientes");
      if (resp.ok) {
        const dadosServidor = await resp.json();
        if (Array.isArray(dadosServidor)) {
          clientes = dadosServidor;
          salvarNoStorage();
          carregouDoServidor = true;
          const badge = document.getElementById("serverStatusBadge");
          if (badge) {
            badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-accent-green inline-block animate-pulse"></span> Servidor Ativo (clientes.json)`;
          }
        }
      }
    } catch (e) {
      console.log("Servidor local não detectado, alternando para LocalStorage.");
    }
  }

  if (!carregouDoServidor) {
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (salvo) {
      try {
        clientes = JSON.parse(salvo);
      } catch (e) {
        clientes = [...DADOS_INICIAIS];
      }
    } else {
      clientes = [...DADOS_INICIAIS];
      salvarNoStorage();
    }
  }

  atualizarDashboard();
}

function salvarNoStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clientes));
}

// ==========================================================
// 5. RENDERIZAÇÃO DA TABELA E KPIS (DESIGN.md)
// ==========================================================
function atualizarDashboard() {
  // 1. Atualizar KPIs
  const total = clientes.length;
  const comPromo = clientes.filter(c => c.aceita_promocoes).length;
  const bairrosUnicos = new Set(clientes.map(c => c.bairro ? c.bairro.trim().toLowerCase() : "")).size;

  document.getElementById("kpiTotalClientes").textContent = total;
  document.getElementById("kpiAceitaPromocoes").textContent = `${comPromo} (${total > 0 ? Math.round((comPromo / total) * 100) : 0}%)`;
  document.getElementById("kpiTotalBairros").textContent = bairrosUnicos;
  document.getElementById("panelTotalClientes").textContent = `${total} Clientes`;
  document.getElementById("navClientCount").textContent = total;
  document.getElementById("broadcastTargetCount").textContent = `${comPromo} clientes`;

  // 2. Renderizar Top Bairros
  renderizarTopBairros();

  // 3. Renderizar Tabela
  renderizarTabela();
}

function getIniciais(nome) {
  if (!nome) return "CL";
  const partes = nome.trim().split(" ");
  if (partes.length === 1) return partes[0].substring(0, 2).toUpperCase();
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

function getCorAvatar(indice) {
  const cores = [
    "bg-brand-100 text-brand-700",
    "bg-amber-100 text-accent-yellow",
    "bg-green-100 text-accent-green",
    "bg-pink-100 text-accent-pink",
    "bg-purple-100 text-brand-600"
  ];
  return cores[indice % cores.length];
}

function renderizarTabela() {
  const tbody = document.getElementById("clientesTableBody");
  const emptyState = document.getElementById("emptyState");
  const busca = document.getElementById("searchInput").value.toLowerCase().trim();

  // Filtragem
  let listaFiltrada = clientes.filter((c) => {
    // Tag filter
    if (filtroAtual === "promocoes" && !c.aceita_promocoes) return false;
    if (filtroAtual === "sem-promocoes" && c.aceita_promocoes) return false;
    if (filtroAtual === "bairro-meier" && !c.bairro.toLowerCase().includes("meier") && !c.bairro.toLowerCase().includes("méier")) return false;
    if (filtroAtual === "bairro-olaria" && !c.bairro.toLowerCase().includes("olaria")) return false;

    // Search text
    if (busca) {
      const nomeMatch = c.nome.toLowerCase().includes(busca);
      const cpfMatch = c.cpf.replace(/\D/g, "").includes(busca.replace(/\D/g, ""));
      const telMatch = c.telefone.replace(/\D/g, "").includes(busca.replace(/\D/g, ""));
      const bairroMatch = c.bairro.toLowerCase().includes(busca);
      return nomeMatch || cpfMatch || telMatch || bairroMatch;
    }

    return true;
  });

  // Atualizar badge de contagem
  document.getElementById("resultCountBadge").textContent = `Exibindo ${listaFiltrada.length} de ${clientes.length}`;

  if (listaFiltrada.length === 0) {
    tbody.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  let html = "";
  listaFiltrada.forEach((cliente) => {
    // Encontra o índice real no array original
    const realIndex = clientes.indexOf(cliente);
    const corAvatar = getCorAvatar(realIndex);
    const iniciais = getIniciais(cliente.nome);
    const telFormatado = formatarTelefone(cliente.telefone);
    const telNumeros = cliente.telefone.replace(/\D/g, "");
    const cpfFormatado = formatarCPF(cliente.cpf);
    const msgWhats = encodeURIComponent(`Olá, ${cliente.nome}! 🍽️ Aqui é do Restaurante Eros. Temos uma promoção especial para você hoje!`);

    html += `
      <tr class="hover:bg-brand-50/40 transition-soft group">
        <!-- Nome e Avatar -->
        <td class="py-3.5 px-5">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full ${corAvatar} font-bold text-xs flex items-center justify-center shadow-xs">
              ${iniciais}
            </div>
            <div>
              <p class="font-bold text-ink-title capitalize leading-snug">${cliente.nome}</p>
              <span class="text-[11px] text-ink-muted">Fonte: ${cliente.fonte || 'sistema'}</span>
            </div>
          </div>
        </td>

        <!-- CPF -->
        <td class="py-3.5 px-4 font-medium text-ink-body font-mono text-xs">
          ${cpfFormatado}
        </td>

        <!-- Telefone & WhatsApp Direct -->
        <td class="py-3.5 px-4">
          <div class="flex items-center gap-2">
            <span class="text-ink-body font-medium text-xs">${telFormatado}</span>
            <a 
              href="https://wa.me/55${telNumeros}?text=${msgWhats}" 
              target="_blank" 
              title="Abrir WhatsApp Web" 
              class="p-1 rounded-full text-accent-green hover:bg-green-100 transition-soft"
            >
              <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </td>

        <!-- Bairro -->
        <td class="py-3.5 px-4">
          <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-canvas-muted text-ink-title border border-gray-200/60 capitalize">
            ${cliente.bairro}
          </span>
        </td>

        <!-- Promoções (Sim / Não) -->
        <td class="py-3.5 px-4">
          ${cliente.aceita_promocoes 
            ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-50 text-accent-green border border-green-200/60">
                 <span class="w-1.5 h-1.5 rounded-full bg-accent-green"></span> Sim
               </span>` 
            : `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-ink-muted">
                 Não
               </span>`
          }
        </td>

        <!-- Data de Cadastro -->
        <td class="py-3.5 px-4 text-xs text-ink-muted">
          ${cliente.cadastrado_em || '--'}
        </td>

        <!-- Ações: Editar e Excluir -->
        <td class="py-3.5 px-5 text-right whitespace-nowrap">
          <div class="flex items-center justify-end gap-1.5">
            <button 
              onclick="editarCliente(${realIndex})" 
              title="Editar cliente"
              class="px-3 py-1.5 rounded-full text-xs font-bold bg-brand-50 text-brand-600 hover:bg-brand-600 hover:text-white transition-soft"
            >
              Editar
            </button>
            <button 
              onclick="abrirDeleteModal(${realIndex})" 
              title="Excluir cliente"
              class="px-2.5 py-1.5 rounded-full text-xs font-bold bg-red-50 text-accent-pink hover:bg-accent-pink hover:text-white transition-soft"
            >
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
  lucide.createIcons();
}

function renderizarTopBairros() {
  const container = document.getElementById("topBairrosList");
  const contagem = {};

  clientes.forEach(c => {
    const b = c.bairro ? c.bairro.trim() : "Outros";
    const formatado = b.charAt(0).toUpperCase() + b.slice(1).toLowerCase();
    contagem[formatado] = (contagem[formatado] || 0) + 1;
  });

  const ordenados = Object.entries(contagem).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const total = clientes.length || 1;

  if (ordenados.length === 0) {
    container.innerHTML = `<p class="text-xs text-ink-muted">Nenhum bairro cadastrado.</p>`;
    return;
  }

  let html = "";
  ordenados.forEach(([bairro, qtd]) => {
    const pct = Math.round((qtd / total) * 100);
    html += `
      <div>
        <div class="flex items-center justify-between text-xs font-medium mb-1">
          <span class="text-ink-title font-semibold">${bairro}</span>
          <span class="text-ink-muted">${qtd} cliente${qtd > 1 ? 's' : ''} (${pct}%)</span>
        </div>
        <div class="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
          <div class="h-full bg-brand-500 rounded-full transition-all duration-500" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// ==========================================================
// 6. CADASTRO E EDIÇÃO DE CLIENTES (metodos.py)
// ==========================================================
async function salvarCliente(event) {
  event.preventDefault();

  const editIndex = parseInt(document.getElementById("editIndex").value);
  const nome = document.getElementById("nome").value.trim();
  const rawCpf = document.getElementById("cpf").value;
  const rawTelefone = document.getElementById("telefone").value;
  const bairro = document.getElementById("bairro").value.trim();
  const aceitaPromocoes = document.getElementById("aceitaPromocoes").checked;

  // 1. Validação de CPF com metodos.py / validarCPF.py
  const cpfLimpo = validarCPF(rawCpf);
  if (!cpfLimpo) {
    mostrarToast("Erro no Cadastro", "Informe um CPF válido com 11 dígitos verificados.", "erro");
    document.getElementById("cpf").focus();
    return;
  }

  // 2. Verificar duplicidade de CPF (exceto na edição do mesmo cliente)
  const cpfJaCadastrado = clientes.some((c, idx) => c.cpf === cpfLimpo && idx !== editIndex);
  if (cpfJaCadastrado) {
    mostrarToast("CPF Duplicado", "Este CPF já se encontra cadastrado no restaurante.", "erro");
    document.getElementById("cpf").focus();
    return;
  }

  // 3. Validação de telefone mínimo (10 ou 11 dígitos)
  const telLimpo = rawTelefone.replace(/\D/g, "");
  if (telLimpo.length < 10) {
    mostrarToast("Telefone Inválido", "Informe um telefone válido com DDD (Ex: 21 98765-4321).", "erro");
    document.getElementById("telefone").focus();
    return;
  }

  // Se servidor HTTP estiver disponível, envia para gravar no clientes.json
  if (window.location.protocol.startsWith("http")) {
    try {
      const resp = await fetch("/api/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          cpf: cpfLimpo,
          telefone: telLimpo,
          bairro,
          aceita_promocoes: aceitaPromocoes,
          is_edicao: editIndex >= 0
        })
      });

      if (resp.ok) {
        const listaAtualizada = await resp.json();
        clientes = listaAtualizada;
        salvarNoStorage();
        atualizarDashboard();
        if (editIndex >= 0) {
          cancelarEdicao();
          mostrarToast("Atualizado com Sucesso!", `${nome} foi atualizado no clientes.json.`, "sucesso");
        } else {
          limparFormulario();
          mostrarToast("Cadastrado com Sucesso!", `${nome} foi gravado no clientes.json.`, "sucesso");
        }
        return;
      } else {
        const err = await resp.json();
        mostrarToast("Atenção", err.erro || "Falha ao gravar no servidor.", "erro");
        return;
      }
    } catch (e) {
      console.warn("Falha na chamada do servidor, mantendo localmente:", e);
    }
  }

  // 4. Modo Local (Fallback quando executado via arquivo local)
  const agora = new Date();
  const dataFormatada = agora.toLocaleDateString("pt-BR") + " " + agora.toLocaleTimeString("pt-BR");

  if (editIndex >= 0) {
    clientes[editIndex].nome = nome;
    clientes[editIndex].cpf = cpfLimpo;
    clientes[editIndex].telefone = telLimpo;
    clientes[editIndex].bairro = bairro;
    clientes[editIndex].aceita_promocoes = aceitaPromocoes;

    salvarNoStorage();
    atualizarDashboard();
    cancelarEdicao();
    mostrarToast("Cliente Atualizado!", `Os dados de ${nome} foram salvos com sucesso.`, "sucesso");
  } else {
    const novoCliente = {
      nome: nome,
      telefone: telLimpo,
      bairro: bairro,
      cpf: cpfLimpo,
      fonte: "sistema",
      aceita_promocoes: aceitaPromocoes,
      cadastrado_em: dataFormatada
    };

    clientes.unshift(novoCliente);
    salvarNoStorage();
    atualizarDashboard();
    limparFormulario();
    mostrarToast("Cadastro Concluído!", `${nome} foi gravado na base de clientes.`, "sucesso");
  }
}

function editarCliente(index) {
  const cliente = clientes[index];
  if (!cliente) return;

  document.getElementById("editIndex").value = index;
  document.getElementById("nome").value = cliente.nome;
  document.getElementById("cpf").value = formatarCPF(cliente.cpf);
  document.getElementById("telefone").value = formatarTelefone(cliente.telefone);
  document.getElementById("bairro").value = cliente.bairro;
  document.getElementById("aceitaPromocoes").checked = cliente.aceita_promocoes;

  // Atualiza visual do formulário para modo Edição
  document.getElementById("formTitle").textContent = "Editar Dados do Cliente";
  document.getElementById("formSubtitle").textContent = `Atualizando cadastro de ${cliente.nome}`;
  document.getElementById("submitBtnText").textContent = "Salvar Alterações";
  document.getElementById("cancelEditBtn").classList.remove("hidden");

  const iconContainer = document.getElementById("formIconContainer");
  iconContainer.className = "w-8 h-8 rounded-full bg-amber-50 text-accent-yellow flex items-center justify-center";
  document.getElementById("formHeaderIcon").setAttribute("data-lucide", "edit-3");

  tratarMascaraCPF(document.getElementById("cpf"));
  lucide.createIcons();

  // Scroll suave até o formulário no mobile
  document.getElementById("formCard").scrollIntoView({ behavior: 'smooth' });
}

function cancelarEdicao() {
  limparFormulario();
  document.getElementById("editIndex").value = "-1";
  document.getElementById("formTitle").textContent = "Cadastrar Novo Cliente";
  document.getElementById("formSubtitle").textContent = "Preencha os dados validados pelo sistema";
  document.getElementById("submitBtnText").textContent = "Gravar Cliente no Sistema";
  document.getElementById("cancelEditBtn").classList.add("hidden");

  const iconContainer = document.getElementById("formIconContainer");
  iconContainer.className = "w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center";
  document.getElementById("formHeaderIcon").setAttribute("data-lucide", "user-plus");
  lucide.createIcons();
}

function limparFormulario() {
  document.getElementById("clienteForm").reset();
  document.getElementById("aceitaPromocoes").checked = true;
  document.getElementById("cpfFeedbackIcon").innerHTML = `<i data-lucide="minus-circle" class="w-4 h-4 text-gray-300"></i>`;
  document.getElementById("cpfStatusBadge").textContent = "11 dígitos";
  document.getElementById("cpfStatusBadge").className = "text-[10px] font-bold text-ink-muted";
  document.getElementById("cpfValidationMsg").classList.add("hidden");
  document.getElementById("cpf").classList.remove("border-accent-pink", "border-accent-green");
  lucide.createIcons();
}

function abrirNovoCadastro() {
  cancelarEdicao();
  document.getElementById("nome").focus();
  document.getElementById("formCard").scrollIntoView({ behavior: 'smooth' });
}

// ==========================================================
// 7. EXCLUSÃO DE CLIENTES (excluir_cliente em metodos.py)
// ==========================================================
function abrirDeleteModal(index) {
  clienteParaExcluirIndex = index;
  const cliente = clientes[index];
  if (!cliente) return;

  document.getElementById("deleteClientName").textContent = `"${cliente.nome}"`;
  const modal = document.getElementById("deleteModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function fecharDeleteModal() {
  clienteParaExcluirIndex = -1;
  const modal = document.getElementById("deleteModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

async function confirmarExclusao() {
  if (clienteParaExcluirIndex >= 0 && clienteParaExcluirIndex < clientes.length) {
    const removido = clientes[clienteParaExcluirIndex];

    // Se servidor HTTP estiver ativo, solicita exclusão no clientes.json
    if (window.location.protocol.startsWith("http")) {
      try {
        const resp = await fetch(`/api/clientes?cpf=${encodeURIComponent(removido.cpf)}`, {
          method: "DELETE"
        });
        if (resp.ok) {
          const listaAtualizada = await resp.json();
          clientes = listaAtualizada;
          salvarNoStorage();
          atualizarDashboard();
          fecharDeleteModal();
          cancelarEdicao();
          mostrarToast("Cliente Excluído", `O cadastro de ${removido.nome} foi removido do clientes.json.`, "alerta");
          return;
        }
      } catch (e) {
        console.warn("Falha ao excluir no servidor, aplicando localmente:", e);
      }
    }

    // Modo local
    clientes.splice(clienteParaExcluirIndex, 1);
    salvarNoStorage();
    atualizarDashboard();
    fecharDeleteModal();
    cancelarEdicao();
    mostrarToast("Cliente Excluído", `O cadastro de ${removido.nome} foi removido com sucesso.`, "alerta");
  }
}

// ==========================================================
// 8. BUSCA E FILTROS EM TEMPO REAL
// ==========================================================
function filtrarClientes() {
  renderizarTabela();
}

function filtrarPorTab(tab) {
  filtroAtual = tab;
  document.querySelectorAll(".tab-btn").forEach(btn => {
    if (btn.getAttribute("data-tab") === tab) {
      btn.className = "tab-btn px-4 py-2 rounded-full text-xs font-bold bg-brand-600 text-white shadow-sm flex items-center gap-2 shrink-0 transition-soft";
    } else {
      btn.className = "tab-btn px-4 py-2 rounded-full text-xs font-medium bg-white text-ink-body border border-[#ECECF2] hover:border-brand-200 shrink-0 transition-soft flex items-center gap-2";
    }
  });
  renderizarTabela();
}

function limparFiltros() {
  document.getElementById("searchInput").value = "";
  filtrarPorTab("todos");
}

// ==========================================================
// 9. EXPORTAÇÃO E IMPORTAÇÃO DE JSON (clientes.json)
// ==========================================================
function exportarJSON() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(clientes, null, 2));
  const downloadAnchor = document.createElement("a");
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "clientes.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  mostrarToast("Exportação Realizada", "Arquivo clientes.json baixado com sucesso!", "sucesso");
}

function importarJSON(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const importados = JSON.parse(e.target.result);
      if (Array.isArray(importados)) {
        // Valida estrutura básica
        clientes = importados.map(c => ({
          nome: c.nome || "Sem Nome",
          telefone: c.telefone ? c.telefone.toString().replace(/\D/g, "") : "",
          bairro: c.bairro || "Geral",
          cpf: c.cpf ? c.cpf.toString().replace(/\D/g, "") : "",
          fonte: c.fonte || "importado",
          aceita_promocoes: Boolean(c.aceita_promocoes),
          cadastrado_em: c.cadastrado_em || new Date().toLocaleString("pt-BR")
        }));

        salvarNoStorage();
        atualizarDashboard();
        mostrarToast("Importação Concluída", `${clientes.length} clientes carregados do arquivo JSON.`, "sucesso");
      } else {
        mostrarToast("Formato Inválido", "O arquivo JSON deve conter uma lista [] de clientes.", "erro");
      }
    } catch (err) {
      mostrarToast("Erro ao Ler Arquivo", "Arquivo JSON corrompido ou inválido.", "erro");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

// ==========================================================
// 10. MODAL WHATSAPP & TOAST FEEDBACK
// ==========================================================
function openBroadcastModal() {
  const modal = document.getElementById("broadcastModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeBroadcastModal() {
  const modal = document.getElementById("broadcastModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function mostrarToast(titulo, mensagem, tipo = "sucesso") {
  const toast = document.getElementById("toast");
  const icon = document.getElementById("toastIcon");
  const titleElem = document.getElementById("toastTitle");
  const msgElem = document.getElementById("toastMessage");

  titleElem.textContent = titulo;
  msgElem.textContent = mensagem;

  if (tipo === "sucesso") {
    icon.className = "w-9 h-9 rounded-full bg-green-100 text-accent-green flex items-center justify-center shrink-0";
    icon.innerHTML = `<i data-lucide="check" class="w-5 h-5"></i>`;
  } else if (tipo === "erro") {
    icon.className = "w-9 h-9 rounded-full bg-red-100 text-accent-pink flex items-center justify-center shrink-0";
    icon.innerHTML = `<i data-lucide="alert-triangle" class="w-5 h-5"></i>`;
  } else {
    icon.className = "w-9 h-9 rounded-full bg-amber-100 text-accent-yellow flex items-center justify-center shrink-0";
    icon.innerHTML = `<i data-lucide="info" class="w-5 h-5"></i>`;
  }

  lucide.createIcons();

  toast.classList.remove("translate-y-24", "opacity-0");
  toast.classList.add("translate-y-0", "opacity-100");

  setTimeout(() => {
    toast.classList.add("translate-y-24", "opacity-0");
    toast.classList.remove("translate-y-0", "opacity-100");
  }, 4000);
}

// ==========================================================
// 11. NAVEGAÇÃO DE TELAS E ESTATÍSTICAS DE PEDIDOS (RESUMO)
// ==========================================================
const NAV_CLASSE_ATIVA = "flex items-center gap-3 px-4 py-3 rounded-full bg-white text-brand-900 font-bold text-sm shadow-md transition-soft";
const NAV_CLASSE_INATIVA = "flex items-center gap-3 px-4 py-3 rounded-full text-brand-200 hover:text-white hover:bg-white/10 transition-soft text-sm font-medium";

function alternarView(view) {
  const viewResumo = document.getElementById("viewResumo");
  const viewClientes = document.getElementById("viewClientes");
  const navResumo = document.getElementById("navResumo");
  const navClientes = document.getElementById("navClientes");
  if (!viewResumo || !viewClientes) return;

  const mostrarResumo = view === "resumo";
  viewResumo.classList.toggle("hidden", !mostrarResumo);
  viewClientes.classList.toggle("hidden", mostrarResumo);

  if (navResumo) {
    navResumo.className = mostrarResumo ? NAV_CLASSE_ATIVA : NAV_CLASSE_INATIVA;
    const iconResumo = navResumo.querySelector("[data-lucide], svg");
    if (iconResumo) iconResumo.classList.toggle("text-brand-600", mostrarResumo);
  }

  if (navClientes) {
    navClientes.className = mostrarResumo ? NAV_CLASSE_INATIVA : NAV_CLASSE_ATIVA;
    const iconClientes = navClientes.querySelector("[data-lucide], svg");
    if (iconClientes) iconClientes.classList.toggle("text-brand-600", !mostrarResumo);
  }

  if (mostrarResumo) {
    carregarResumoVendas();
  }
}

function formatarMoedaBRL(valor) {
  if (typeof valor !== "number" || !Number.isFinite(valor)) {
    return "—";
  }
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function renderizarResumoPedidos(dados) {
  const campos = [
    ["resumoTicketMedio", dados?.ticket_medio],
    ["resumoMediana", dados?.mediana],
    ["resumoPercentil90", dados?.p90],
    ["resumoDesvioPadrao", dados?.desvio_padrao]
  ];

  campos.forEach(([id, valor]) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = formatarMoedaBRL(valor);
    }
  });
}

async function carregarResumoVendas() {
  if (!window.location.protocol.startsWith("http")) {
    renderizarResumoPedidos(null);
    return;
  }

  try {
    const resp = await fetch("/api/vendas/resumo");
    if (!resp.ok) {
      renderizarResumoPedidos(null);
      return;
    }
    const dados = await resp.json();
    renderizarResumoPedidos(dados);
  } catch (e) {
    console.warn("API de resumo de vendas indisponível:", e);
    renderizarResumoPedidos(null);
  }
}

// ==========================================================
// INICIALIZAÇÃO DA APLICAÇÃO AO CARREGAR
// ==========================================================
document.addEventListener("DOMContentLoaded", () => {
  carregarClientes();
  carregarResumoVendas();
  lucide.createIcons();
});
