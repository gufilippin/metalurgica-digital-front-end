const ativos = [
    {
        id: "R-01",
        nome: "Robô Solda Ponto KUKA KR-210",
        setor: "Solda Ponto",
        estado: "falha",
        oee: 61.5,
        resumo: "Sobreaquecimento crítico no transformador de solda (94°C). Bloqueio automático acionado.",
        descricao: "Célula principal de ponteamento estrutural do chassi — Linha Automotiva A.",
        telemetria: { temp: 94, tempLimite: 80, corrente: 48.5, tensao: "Trifásico 380V", ciclos: 142890, revisao: "Revisão a cada 150k", vibracao: 4.2, norma: "ISO 10816-3" },
        alertas: { temp: "falha" },
        ficha: [
            ["Fabricante / Modelo", "KUKA Robotics KR 210 R2700"],
            ["Carga Útil Máxima", "210 kg / Alcance 2.700 mm"],
            ["Controlador IHM", "KR C4 Industrial Ethernet"],
            ["Pinça de Solda", "Servo-pinça MFDC 1000Hz"],
            ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"],
            ["Última Preventiva", "12/10/2026"]
        ],
        historico: [
            { estado: "falha", quando: "Hoje, 19:42", msg: "Alarme E-402: Temperatura do transformador excedeu 90°C." },
            { estado: "atencao", quando: "Hoje, 18:15", msg: "Pré-alarme térmico: 82°C detectado durante pico de ciclo." },
            { estado: "ok", quando: "Ontem, 14:10", msg: "Calibração de eletrodos concluída sem desvios." }
        ]
    },
    {
        id: "R-02",
        nome: "Robô Solda MIG ABB IRB-2600",
        setor: "Solda MIG",
        estado: "atencao",
        oee: 83,
        resumo: "Oscilação na vazão do gás de proteção e proximidade do limite térmico (76°C).",
        descricao: "Soldagem MIG de longarinas e travessas — Linha Automotiva B.",
        telemetria: { temp: 76, tempLimite: 80, corrente: 31.2, tensao: "Trifásico 380V", ciclos: 88410, revisao: "Revisão a cada 120k", vibracao: 3.1, norma: "ISO 10816-3" },
        alertas: { temp: "atencao" },
        ficha: [
            ["Fabricante / Modelo", "ABB IRB 2600-20/1.65"],
            ["Carga Útil Máxima", "20 kg / Alcance 1.650 mm"],
            ["Controlador IHM", "ABB IRC5 Compact"],
            ["Fonte de Solda", "Fronius TPS 500i"],
            ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"],
            ["Última Preventiva", "28/09/2026"]
        ],
        historico: [
            { estado: "atencao", quando: "Hoje, 19:05", msg: "Vazão de gás de proteção abaixo de 14 L/min por 3 minutos." },
            { estado: "atencao", quando: "Hoje, 16:30", msg: "Temperatura do motor do eixo 2 chegou a 76°C." },
            { estado: "ok", quando: "Ontem, 09:40", msg: "Troca de bico de contato e bocal concluída." }
        ]
    },
    {
        id: "P-04",
        nome: "Prensa Hidráulica Schuler 800T",
        setor: "Estamparia",
        estado: "falha",
        oee: 54,
        resumo: "Queda abrupta de pressão no circuito hidráulico secundário e vibração elevada.",
        descricao: "Prensa de embutimento profundo de painéis de carroceria — Estamparia Linha 2.",
        telemetria: { temp: 88, tempLimite: 75, corrente: 62, tensao: "Trifásico 440V", ciclos: 98420, revisao: "Revisão a cada 100k", vibracao: 6.8, norma: "ISO 10816-3" },
        alertas: { temp: "falha", vibracao: "falha", ciclos: "atencao" },
        ficha: [
            ["Fabricante / Modelo", "Schuler Hydraulic Press 800T"],
            ["Força Nominal", "8.000 kN"],
            ["Controlador IHM", "Siemens S7-1500 + Comfort Panel"],
            ["Fluido Hidráulico", "ISO VG 46 / Reservatório 1.200 L"],
            ["Protocolo IoT", "Modbus TCP / MQTT Broker Planta 01"],
            ["Última Preventiva", "03/09/2026"]
        ],
        historico: [
            { estado: "falha", quando: "Hoje, 19:30", msg: "Pressão do circuito secundário caiu de 280 para 190 bar." },
            { estado: "falha", quando: "Hoje, 19:28", msg: "Vibração do cabeçote acima de 6 mm/s. Prensa bloqueada." },
            { estado: "atencao", quando: "Ontem, 22:10", msg: "Temperatura do óleo em 79°C, acima do limite nominal." }
        ]
    },
    {
        id: "R-05",
        nome: "Robô Solda Ponto FANUC R-2000iC",
        setor: "Solda Ponto",
        estado: "ok",
        oee: 94.8,
        resumo: "Operando dentro dos parâmetros ideais.",
        descricao: "Ponteamento de reforços de assoalho — Linha Automotiva A.",
        telemetria: { temp: 58, tempLimite: 80, corrente: 40.1, tensao: "Trifásico 380V", ciclos: 61250, revisao: "Revisão a cada 150k", vibracao: 1.4, norma: "ISO 10816-3" },
        alertas: {},
        ficha: [
            ["Fabricante / Modelo", "FANUC R-2000iC/210F"],
            ["Carga Útil Máxima", "210 kg / Alcance 2.655 mm"],
            ["Controlador IHM", "FANUC R-30iB Plus"],
            ["Pinça de Solda", "Servo-pinça pneumática X"],
            ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"],
            ["Última Preventiva", "05/11/2026"]
        ],
        historico: [
            { estado: "ok", quando: "Hoje, 17:00", msg: "Ciclo de produção do lote #441 finalizado sem alarmes." },
            { estado: "ok", quando: "Ontem, 08:00", msg: "Verificação de rotina de torque dos eixos aprovada." }
        ]
    },
    {
        id: "PT-02",
        nome: "Cabine Pintura Eletrostática Dürr",
        setor: "Pintura",
        estado: "ok",
        oee: 91.5,
        resumo: "Pressão positiva da cabine e exaustão estabilizadas.",
        descricao: "Aplicação eletrostática de tinta em pó em subconjuntos — Pintura 1.",
        telemetria: { temp: 26, tempLimite: 40, corrente: 18.7, tensao: "Monofásico 220V", ciclos: 33780, revisao: "Revisão a cada 80k", vibracao: 0.9, norma: "ISO 10816-1" },
        alertas: {},
        ficha: [
            ["Fabricante / Modelo", "Dürr EcoBell Cabine Compacta"],
            ["Vazão de Exaustão", "18.000 m³/h"],
            ["Controlador IHM", "Beckhoff CX5140"],
            ["Sistema de Filtragem", "Filtros de cartucho classe M"],
            ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"],
            ["Última Preventiva", "20/10/2026"]
        ],
        historico: [
            { estado: "ok", quando: "Hoje, 15:20", msg: "Pressão diferencial dos filtros dentro da faixa." },
            { estado: "ok", quando: "Ontem, 11:05", msg: "Troca de cartuchos de filtragem concluída." }
        ]
    },
    {
        id: "R-08",
        nome: "Robô Solda MIG Yaskawa Motoman",
        setor: "Solda MIG",
        estado: "atencao",
        oee: 85.4,
        resumo: "Contador atingiu 98,6% da vida útil preventiva do redutor do eixo 3.",
        descricao: "Soldagem MIG de suportes e braços de suspensão — Linha Automotiva B.",
        telemetria: { temp: 71, tempLimite: 80, corrente: 29.8, tensao: "Trifásico 380V", ciclos: 147900, revisao: "Revisão a cada 150k", vibracao: 2.7, norma: "ISO 10816-3" },
        alertas: { ciclos: "atencao", temp: "atencao" },
        ficha: [
            ["Fabricante / Modelo", "Yaskawa Motoman MA1440"],
            ["Carga Útil Máxima", "12 kg / Alcance 1.440 mm"],
            ["Controlador IHM", "Yaskawa YRC1000"],
            ["Fonte de Solda", "Miller Auto-Continuum 350"],
            ["Protocolo IoT", "OPC-UA / MQTT Broker Planta 01"],
            ["Última Preventiva", "15/08/2026"]
        ],
        historico: [
            { estado: "atencao", quando: "Hoje, 14:50", msg: "Vida útil do redutor do eixo 3 em 98,6%. Agendar troca." },
            { estado: "ok", quando: "Ontem, 13:30", msg: "Lubrificação dos eixos 1 a 6 realizada." }
        ]
    }
];

const ROTULO_ESTADO = { ok: "OK", atencao: "ATENÇÃO", falha: "FALHA" };

const ROTULO_PRIORIDADE = {
    critica: "Crítica (Linha Parada)",
    alta: "Alta",
    media: "Média",
    baixa: "Baixa"
};

const CATEGORIAS = {
    engenharia: "Decisão de Engenharia",
    nr12: "Segurança / NR-12",
    turno: "Passagem de Turno"
};

const META_OEE = 85;

const CHAVES = {
    modo: "ihm_modo",
    rascunhoOS: "ihm_os_rascunho",
    ordens: "ihm_os_emitidas",
    ultimoNumeroOS: "ihm_os_ultimo_numero",
    comunicados: "ihm_comunicados"
};

function criar(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
}

function porId(id) {
    return document.getElementById(id);
}

function limparTexto(valor) {
    return String(valor).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
}

function lerStorage(chave, padrao) {
    try {
        const bruto = localStorage.getItem(chave);
        return bruto ? JSON.parse(bruto) : padrao;
    } catch (erro) {
        return padrao;
    }
}

function gravarStorage(chave, valor) {
    try {
        localStorage.setItem(chave, JSON.stringify(valor));
        return true;
    } catch (erro) {
        return false;
    }
}

function removerStorage(chave) {
    try {
        localStorage.removeItem(chave);
    } catch (erro) {  }
}

function dois(n) {
    return String(n).padStart(2, "0");
}

function formatarHora(data) {
    return dois(data.getHours()) + ":" + dois(data.getMinutes());
}

function formatarQuando(iso) {
    const data = new Date(iso);
    const hoje = new Date();
    const ontem = new Date();
    ontem.setDate(hoje.getDate() - 1);

    const mesmoDia = (a, b) => a.toDateString() === b.toDateString();

    if (mesmoDia(data, hoje)) return "Hoje, " + formatarHora(data);
    if (mesmoDia(data, ontem)) return "Ontem, " + formatarHora(data);
    return dois(data.getDate()) + "/" + dois(data.getMonth() + 1) + ", " + formatarHora(data);
}

function numero(valor, casas) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: casas || 0,
        maximumFractionDigits: casas || 0
    });
}

function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function buscarAtivo(id) {
    return ativos.find(a => a.id === id);
}

function transformarEmSlug(texto) {
    return normalizar(texto).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const botoesNavegacao = document.querySelectorAll(".nav-item");
const telas = document.querySelectorAll(".tela");

function irParaTela(nomeTela, moverFoco) {
    botoesNavegacao.forEach(botao => {
        const ativo = botao.dataset.tela === nomeTela;
        botao.classList.toggle("ativo", ativo);
        if (ativo) {
            botao.setAttribute("aria-current", "page");
        } else {
            botao.removeAttribute("aria-current");
        }
    });

    telas.forEach(tela => {
        const ativa = tela.id === nomeTela;
        tela.hidden = !ativa;
        tela.classList.toggle("ativa", ativa);
    });

    window.scrollTo({ top: 0 });

    if (moverFoco) {
        const titulo = porId(nomeTela).querySelector("h2");
        if (titulo) {
            titulo.setAttribute("tabindex", "-1");
            titulo.focus({ preventScroll: true });
        }
    }
}

botoesNavegacao.forEach(botao => {
    botao.addEventListener("click", () => irParaTela(botao.dataset.tela, false));
});

const TEXTOS_MODO = {
    tecnico: {
        icone: "🔧",
        titulo: "Visão: Técnico de Manutenção (Tablet Chão de Fábrica)",
        texto: "Controles ampliados para toque (touch-friendly), alertas críticos em destaque e acesso direto à Ordem de Serviço."
    },
    engenheiro: {
        icone: "📊",
        titulo: "Visão: Engenheiro de Produção (Sala de Controle)",
        texto: "Painel analítico com indicadores de eficiência (OEE), filtros combinados por setor e estado e registro de decisões operacionais."
    }
};

function aplicarModo(modo) {
    const dados = TEXTOS_MODO[modo] || TEXTOS_MODO.tecnico;
    const modoValido = TEXTOS_MODO[modo] ? modo : "tecnico";

    document.body.classList.toggle("modo-eng", modoValido === "engenheiro");

    document.querySelectorAll("[data-modo]").forEach(botao => {
        const selecionado = botao.dataset.modo === modoValido;
        botao.classList.toggle("modo-selecionado", selecionado);
        botao.setAttribute("aria-pressed", String(selecionado));
    });

    porId("bannerIcone").textContent = dados.icone;
    porId("bannerTitulo").textContent = dados.titulo;
    porId("bannerTexto").textContent = dados.texto;

    gravarStorage(CHAVES.modo, modoValido);
}

document.querySelectorAll("[data-modo]").forEach(botao => {
    botao.addEventListener("click", () => aplicarModo(botao.dataset.modo));
});

function atualizarRelogio() {
    porId("horario").textContent = formatarHora(new Date());
}

const filtros = { texto: "", setor: "todos", estado: "todos" };

const campoBusca = porId("buscarAtivo");
const seletorSetor = porId("setorPlanta");
const botoesEstado = document.querySelectorAll(".filtro-status");

function montarSeletorSetor() {
    seletorSetor.textContent = "";

    const setores = [...new Set(ativos.map(a => a.setor))];

    const todos = criar("option", "", "Todos os Setores (" + setores.length + ")");
    todos.value = "todos";
    seletorSetor.appendChild(todos);

    setores.forEach(setor => {
        const opcao = criar("option", "", setor);
        opcao.value = transformarEmSlug(setor);
        seletorSetor.appendChild(opcao);
    });
}

function atualizarIndicadores() {
    const ok = ativos.filter(a => a.estado === "ok").length;
    const atencao = ativos.filter(a => a.estado === "atencao").length;
    const falha = ativos.filter(a => a.estado === "falha").length;
    const oee = ativos.reduce((soma, a) => soma + a.oee, 0) / ativos.length;

    porId("indOee").textContent = numero(oee, 1) + "%";
    porId("indOk").textContent = ok;
    porId("indTotal").textContent = "de " + ativos.length + " ativos";
    porId("indAtencao").textContent = atencao;
    porId("indFalha").textContent = falha;

    porId("notifAlertas").textContent = atencao + falha;
    porId("notifAlertas").hidden = (atencao + falha) === 0;

    porId("indOee").classList.toggle("abaixo-meta", oee < META_OEE);
}

function atualizarAlertaCritico() {
    const criticos = ativos.filter(a => a.estado === "falha");
    const caixa = porId("alertaCritico");

    if (criticos.length === 0) {
        caixa.hidden = true;
        return;
    }

    const principal = criticos[0];
    caixa.hidden = false;
    caixa.dataset.ativo = principal.id;

    porId("alertaQuantidade").textContent = criticos.length + " equipamento(s) em falha crítica";
    porId("alertaTitulo").textContent = principal.nome + " (" + principal.id + ") — " + principal.setor;
    porId("alertaTexto").textContent = principal.resumo;
}

function ativosFiltrados() {
    const termo = normalizar(filtros.texto.trim());

    return ativos.filter(ativo => {
        const textoAtivo = normalizar(ativo.id + " " + ativo.nome + " " + ativo.setor);
        const passaTexto = termo === "" || textoAtivo.includes(termo);

        const passaSetor = filtros.setor === "todos" || transformarEmSlug(ativo.setor) === filtros.setor;

        const estadoFiltro = filtros.estado === "critico" ? "falha" : filtros.estado;
        const passaEstado = filtros.estado === "todos" || ativo.estado === estadoFiltro;

        return passaTexto && passaSetor && passaEstado;
    });
}

function classeMetrica(ativo, chave) {
    const nivel = ativo.alertas[chave];
    return nivel ? "valor-" + nivel : "";
}

function criarMetrica(rotulo, valor, classe) {
    const caixa = criar("div", "metrica");
    caixa.appendChild(criar("span", "", rotulo));
    caixa.appendChild(criar("strong", classe, valor));
    return caixa;
}

function criarCartaoAtivo(ativo) {
    const cartao = criar("article", "ativo-card estado-" + ativo.estado);
    cartao.setAttribute("aria-label", ativo.id + " " + ativo.nome);

    const topo = criar("div", "ativo-topo");
    topo.appendChild(criar("span", "ativo-tag", ativo.id));

    const badge = criar("span", "badge-estado estado-" + ativo.estado);
    if (ativo.estado === "falha") badge.appendChild(criar("span", "status-ponto ponto-vermelho"));
    if (ativo.estado === "atencao") badge.appendChild(criar("span", "status-ponto ponto-amarelo"));
    if (ativo.estado === "ok") badge.appendChild(criar("span", "status-ponto ponto-verde"));
    badge.appendChild(document.createTextNode(ROTULO_ESTADO[ativo.estado]));
    topo.appendChild(badge);
    cartao.appendChild(topo);

    cartao.appendChild(criar("h3", "", ativo.nome));

    const setor = criar("p", "ativo-setor", "Setor: ");
    setor.appendChild(criar("strong", "", ativo.setor));
    cartao.appendChild(setor);

    cartao.appendChild(criar("p", "ativo-resumo", ativo.resumo));

    const metricas = criar("div", "ativo-metricas");
    metricas.appendChild(criarMetrica("TEMP.", ativo.telemetria.temp + "°C", classeMetrica(ativo, "temp")));
    metricas.appendChild(criarMetrica("OEE", numero(ativo.oee, 1) + "%", ativo.oee < 60 ? "valor-falha" : ""));
    metricas.appendChild(criarMetrica("VIBRAÇÃO", numero(ativo.telemetria.vibracao, 1), classeMetrica(ativo, "vibracao")));
    cartao.appendChild(metricas);

    const acoes = criar("div", "ativo-acoes");

    const btnDetalhes = criar("button", "btn-card detalhes", "Detalhes");
    btnDetalhes.type = "button";
    btnDetalhes.setAttribute("aria-label", "Ver detalhes de " + ativo.id + " " + ativo.nome);
    btnDetalhes.addEventListener("click", () => abrirDetalhe(ativo.id));

    const btnOS = criar("button", "btn-card abrir-os");
    btnOS.type = "button";
    btnOS.setAttribute("aria-label", "Abrir OS para " + ativo.id + " " + ativo.nome);
    btnOS.appendChild(criar("span", "", "🔧"));
    btnOS.appendChild(document.createTextNode("Abrir OS"));
    btnOS.addEventListener("click", () => {
        abrirOS(ativo.id, ativo.estado === "falha" ? "critica" : "");
    });

    acoes.appendChild(btnDetalhes);
    acoes.appendChild(btnOS);
    cartao.appendChild(acoes);

    return cartao;
}

function renderizarAtivos() {
    const grade = porId("gradeAtivos");
    const lista = ativosFiltrados();

    grade.textContent = "";
    lista.forEach(ativo => grade.appendChild(criarCartaoAtivo(ativo)));

    const vazio = lista.length === 0;
    porId("estadoVazio").hidden = !vazio;
    grade.hidden = vazio;

    porId("contagemAtivos").textContent = vazio
        ? "Nenhum ativo encontrado"
        : "Exibindo " + lista.length + " de " + ativos.length + " ativos";
}

function redefinirFiltros() {
    filtros.texto = "";
    filtros.setor = "todos";
    filtros.estado = "todos";

    campoBusca.value = "";
    seletorSetor.value = "todos";

    botoesEstado.forEach(botao => {
        const selecionado = botao.dataset.status === "todos";
        botao.classList.toggle("selecionado", selecionado);
        botao.setAttribute("aria-pressed", String(selecionado));
    });

    renderizarAtivos();
}

campoBusca.addEventListener("input", () => {
    filtros.texto = campoBusca.value;
    renderizarAtivos();
});

seletorSetor.addEventListener("change", () => {
    filtros.setor = seletorSetor.value;
    renderizarAtivos();
});

botoesEstado.forEach(botao => {
    botao.addEventListener("click", () => {
        filtros.estado = botao.dataset.status;

        botoesEstado.forEach(item => {
            const selecionado = item === botao;
            item.classList.toggle("selecionado", selecionado);
            item.setAttribute("aria-pressed", String(selecionado));
        });

        renderizarAtivos();
    });
});

porId("limparFiltros").addEventListener("click", redefinirFiltros);
porId("redefinirFiltros").addEventListener("click", () => {
    redefinirFiltros();
    campoBusca.focus();
});

porId("alertaInspecionar").addEventListener("click", () => {
    abrirDetalhe(porId("alertaCritico").dataset.ativo);
});

porId("alertaAbrirOS").addEventListener("click", () => {
    abrirOS(porId("alertaCritico").dataset.ativo, "critica");
});

let ativoAtualId = ativos[0].id;

function montarSeletorTrocarAtivo() {
    const seletor = porId("trocarAtivo");
    seletor.textContent = "";

    ativos.forEach(ativo => {
        const opcao = criar("option", "", "[" + ativo.id + "] " + ativo.nome);
        opcao.value = ativo.id;
        seletor.appendChild(opcao);
    });
}

function definirTelemetria(idValor, idNota, texto, nota, nivel) {
    const valor = porId(idValor);
    valor.textContent = texto;
    valor.className = nivel ? "valor-" + nivel : "";
    porId(idNota).textContent = nota;
}

function renderizarDetalhe(id) {
    const ativo = buscarAtivo(id);
    if (!ativo) return;

    ativoAtualId = ativo.id;
    porId("trocarAtivo").value = ativo.id;

    porId("detTag").textContent = ativo.id;

    const badge = porId("detBadge");
    badge.className = "badge-estado estado-" + ativo.estado;
    badge.textContent = ROTULO_ESTADO[ativo.estado];

    porId("detSetor").textContent = "Setor: " + ativo.setor;
    porId("tituloDetalhe").textContent = ativo.nome;
    porId("detDescricao").textContent = ativo.descricao;

    const t = ativo.telemetria;
    definirTelemetria("telTemp", "telTempNota", t.temp + " °C", "Limite nominal: " + t.tempLimite + " °C", ativo.alertas.temp);
    definirTelemetria("telCorrente", "telCorrenteNota", numero(t.corrente, 1) + " A", t.tensao, ativo.alertas.corrente);
    definirTelemetria("telCiclos", "telCiclosNota", numero(t.ciclos), t.revisao, ativo.alertas.ciclos);
    definirTelemetria("telVibracao", "telVibracaoNota", numero(t.vibracao, 1) + " mm/s", t.norma, ativo.alertas.vibracao);

    const corpo = porId("tabelaFicha");
    corpo.textContent = "";
    ativo.ficha.forEach(([parametro, valor]) => {
        const linha = criar("tr");
        const th = criar("th", "", parametro);
        th.scope = "row";
        linha.appendChild(th);
        linha.appendChild(criar("td", "", valor));
        corpo.appendChild(linha);
    });

    const lista = porId("listaHistorico");
    lista.textContent = "";
    ativo.historico.forEach(evento => {
        const item = criar("li", "evento estado-" + evento.estado);
        const topo = criar("div", "evento-topo");
        topo.appendChild(criar("strong", "", ROTULO_ESTADO[evento.estado]));
        topo.appendChild(criar("time", "", evento.quando));
        item.appendChild(topo);
        item.appendChild(criar("p", "", evento.msg));
        lista.appendChild(item);
    });
}

function abrirDetalhe(id) {
    renderizarDetalhe(id);
    irParaTela("detalhes", true);
}

porId("trocarAtivo").addEventListener("change", evento => renderizarDetalhe(evento.target.value));
porId("voltarMonitoramento").addEventListener("click", () => irParaTela("monitoramento", true));
porId("detAbrirOS").addEventListener("click", () => {
    const ativo = buscarAtivo(ativoAtualId);
    abrirOS(ativo.id, ativo.estado === "falha" ? "critica" : "");
});

const formOS = porId("formOS");

const camposOS = {
    equipamento: { campo: porId("osEquipamento"), erro: porId("erroEquipamento") },
    prioridade:  { campo: porId("osPrioridade"),  erro: porId("erroPrioridade") },
    nome:        { campo: porId("osNome"),        erro: porId("erroNome") },
    email:       { campo: porId("osEmail"),       erro: porId("erroEmail") },
    telefone:    { campo: porId("osTelefone"),    erro: porId("erroTelefone") },
    diagnostico: { campo: porId("osDiagnostico"), erro: porId("erroDiagnostico") }
};

const MIN_DIAGNOSTICO = 15;
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const regrasOS = {
    equipamento(valor) {
        return valor ? "" : "Selecione o equipamento.";
    },
    prioridade(valor) {
        return valor ? "" : "Selecione o nível de prioridade.";
    },
    nome(valor) {
        const texto = limparTexto(valor);
        if (!texto) return "Informe o nome ou a matrícula do solicitante.";
        if (texto.length < 3) return "O nome deve ter pelo menos 3 caracteres.";
        return "";
    },
    email(valor) {
        const texto = limparTexto(valor);
        if (!texto) return "Informe o e-mail corporativo.";
        if (!REGEX_EMAIL.test(texto)) return "E-mail inválido. Exemplo: tecnico@metalurgica.com.br";
        return "";
    },
    telefone(valor) {
        const digitos = valor.replace(/\D/g, "");
        if (!digitos) return "Informe o telefone ou celular.";
        if (digitos.length < 10) return "Telefone incompleto: informe DDD + número (mínimo 10 dígitos).";
        return "";
    },
    diagnostico(valor) {
        const tamanho = limparTexto(valor).length;
        if (!tamanho) return "Descreva o sintoma observado.";
        if (tamanho < MIN_DIAGNOSTICO) return "Descreva com mais detalhes: faltam " + (MIN_DIAGNOSTICO - tamanho) + " caractere(s).";
        return "";
    }
};

const camposTocados = new Set();

function validarCampoOS(nome, mostrar) {
    const { campo, erro } = camposOS[nome];
    const mensagem = regrasOS[nome](campo.value);

    if (mostrar) {
        erro.textContent = mensagem;
        campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
        campo.classList.toggle("valido", !mensagem);
    }

    return mensagem === "";
}

function atualizarContador() {
    const tamanho = limparTexto(camposOS.diagnostico.campo.value).length;
    const contador = porId("contadorDiagnostico");
    contador.textContent = Math.min(tamanho, 999) + "/" + MIN_DIAGNOSTICO;
    contador.classList.toggle("ok", tamanho >= MIN_DIAGNOSTICO);
}

function mascararTelefone(valor) {
    const d = valor.replace(/\D/g, "").slice(0, 11);
    if (d.length <= 2) return d ? "(" + d : "";
    if (d.length <= 6) return "(" + d.slice(0, 2) + ") " + d.slice(2);
    if (d.length <= 10) return "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
    return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
}

function mensagemOS(texto, erro) {
    const caixa = porId("mensagemOS");
    caixa.textContent = texto;
    caixa.classList.toggle("erro", Boolean(erro));
}

function resetarVisualCampos() {
    camposTocados.clear();
    Object.values(camposOS).forEach(({ campo, erro }) => {
        erro.textContent = "";
        campo.removeAttribute("aria-invalid");
        campo.classList.remove("valido");
    });
}

Object.keys(camposOS).forEach(nome => {
    const { campo } = camposOS[nome];
    const evento = campo.tagName === "SELECT" ? "change" : "input";

    campo.addEventListener(evento, () => {
        if (nome === "telefone") campo.value = mascararTelefone(campo.value);
        if (nome === "diagnostico") atualizarContador();

        camposTocados.add(nome);
        validarCampoOS(nome, true);
        mensagemOS("");
    });

    campo.addEventListener("blur", () => {
        camposTocados.add(nome);
        validarCampoOS(nome, true);
    });
});

function montarSeletorEquipamento() {
    const seletor = camposOS.equipamento.campo;
    ativos.forEach(ativo => {
        const opcao = criar("option", "", "[" + ativo.id + "] " + ativo.nome);
        opcao.value = ativo.id;
        seletor.appendChild(opcao);
    });
}

function coletarDadosOS() {
    return {
        equipamento: camposOS.equipamento.campo.value,
        prioridade: camposOS.prioridade.campo.value,
        nome: camposOS.nome.campo.value,
        email: camposOS.email.campo.value,
        telefone: camposOS.telefone.campo.value,
        diagnostico: camposOS.diagnostico.campo.value
    };
}

function preencherFormularioOS(dados) {
    Object.keys(camposOS).forEach(nome => {
        camposOS[nome].campo.value = dados[nome] || "";
    });
    atualizarContador();
}

function salvarRascunhoOS() {
    const dados = coletarDadosOS();
    const temConteudo = Object.values(dados).some(v => limparTexto(v) !== "");

    if (!temConteudo) {
        mensagemOS("Preencha ao menos um campo para salvar o rascunho.", true);
        return;
    }

    const salvou = gravarStorage(CHAVES.rascunhoOS, dados);
    mensagemOS(
        salvou
            ? "Rascunho salvo neste navegador às " + formatarHora(new Date()) + "."
            : "Não foi possível salvar: o armazenamento local está indisponível.",
        !salvou
    );
}

function recuperarRascunhoOS() {
    const dados = lerStorage(CHAVES.rascunhoOS, null);
    if (!dados || typeof dados !== "object") return;

    preencherFormularioOS(dados);
    camposOS.telefone.campo.value = mascararTelefone(camposOS.telefone.campo.value);
    mensagemOS("Rascunho recuperado automaticamente.");
}

function limparFormularioOS() {
    formOS.reset();
    removerStorage(CHAVES.rascunhoOS);
    resetarVisualCampos();
    atualizarContador();
    mensagemOS("Formulário limpo e rascunho removido.");
}

function carregarOrdens() {
    let ordens = lerStorage(CHAVES.ordens, null);

    if (!Array.isArray(ordens)) {
        const seed = new Date();
        seed.setHours(19, 35, 0, 0);

        ordens = [{
            numero: "OS-2026-089",
            equipamento: "P-04",
            prioridade: "critica",
            nome: "Marcos Oliveira (Mat. 3104)",
            email: "marcos.oliveira@metalurgica.com.br",
            telefone: "(49) 99988-3104",
            diagnostico: "Vazamento identificado no bloco distribuidor hidráulico B. Necessária substituição de vedação.",
            criadaEm: seed.toISOString()
        }];
        gravarStorage(CHAVES.ordens, ordens);
    }

    return ordens;
}

function proximoNumeroOS(ordens) {
    const maior = ordens.reduce((max, os) => {
        const n = parseInt(String(os.numero).split("-").pop(), 10);
        return Number.isNaN(n) ? max : Math.max(max, n);
    }, 0);

    // Considera também o último número já emitido, para que excluir a OS
    // mais recente não faça o mesmo número ser reutilizado depois.
    const ultimo = Number(lerStorage(CHAVES.ultimoNumeroOS, 0)) || 0;
    const proximo = Math.max(maior, ultimo) + 1;

    gravarStorage(CHAVES.ultimoNumeroOS, proximo);
    return "OS-2026-" + String(proximo).padStart(3, "0");
}

function criarItemOS(os) {
    const ativo = buscarAtivo(os.equipamento);
    const prioridade = ROTULO_PRIORIDADE[os.prioridade] ? os.prioridade : "media";

    const item = criar("li", "item-os prioridade-" + prioridade);

    const topo = criar("div", "item-os-topo");
    topo.appendChild(criar("span", "ativo-tag", String(os.numero)));
    topo.appendChild(criar("span", "pill-prioridade " + prioridade, ROTULO_PRIORIDADE[prioridade]));
    item.appendChild(topo);

    const titulo = ativo ? "[" + ativo.id + "] " + ativo.nome : String(os.equipamento);
    item.appendChild(criar("h4", "", titulo));
    item.appendChild(criar("p", "", String(os.diagnostico)));

    const rodape = criar("div", "item-os-rodape");
    const solicitante = criar("span", "", "Solicitante: ");
    solicitante.appendChild(criar("strong", "", String(os.nome)));
    rodape.appendChild(solicitante);

    const direita = criar("div", "item-os-direita");

    const hora = criar("time", "", formatarQuando(os.criadaEm));
    hora.dateTime = os.criadaEm;
    direita.appendChild(hora);

    const area = criar("span", "area-excluir");
    mostrarBotaoExcluir(area, os);
    direita.appendChild(area);

    rodape.appendChild(direita);
    item.appendChild(rodape);

    return item;
}

/* ---------- Exclusão de OS (botão discreto + confirmação no próprio cartão) ---------- */

function mostrarBotaoExcluir(area, os) {
    area.textContent = "";

    const botao = criar("button", "btn-excluir-os", "Excluir");
    botao.type = "button";
    botao.setAttribute("aria-label", "Excluir " + os.numero);
    botao.addEventListener("click", () => mostrarConfirmacaoExcluir(area, os));
    area.appendChild(botao);
}

function mostrarConfirmacaoExcluir(area, os) {
    area.textContent = "";

    area.appendChild(criar("span", "pergunta-excluir", "Excluir esta OS?"));

    const confirmar = criar("button", "btn-excluir-os confirmar", "Sim");
    confirmar.type = "button";
    confirmar.setAttribute("aria-label", "Confirmar exclusão de " + os.numero);
    confirmar.addEventListener("click", () => excluirOS(os.numero));

    const cancelar = criar("button", "btn-excluir-os", "Não");
    cancelar.type = "button";
    cancelar.setAttribute("aria-label", "Cancelar exclusão de " + os.numero);
    cancelar.addEventListener("click", () => {
        mostrarBotaoExcluir(area, os);
        area.querySelector("button").focus();
    });

    area.appendChild(confirmar);
    area.appendChild(cancelar);
    cancelar.focus();
}

function excluirOS(numero) {
    const restantes = carregarOrdens().filter(os => os.numero !== numero);
    gravarStorage(CHAVES.ordens, restantes);

    renderizarOrdens();
    mensagemOS("Ordem de serviço " + numero + " excluída.");

    // Devolve o foco ao título da lista, já que o botão pressionado deixou de existir
    const titulo = porId("tituloListaOS");
    titulo.setAttribute("tabindex", "-1");
    titulo.focus({ preventScroll: true });
}

function renderizarOrdens() {
    const ordens = carregarOrdens();
    const lista = porId("listaOS");
    lista.textContent = "";

    if (ordens.length === 0) {
        lista.appendChild(criar("li", "lista-vazia", "Nenhuma ordem de serviço ativa. Use o formulário para emitir a primeira."));
    } else {
        ordens.slice().reverse().forEach(os => lista.appendChild(criarItemOS(os)));
    }

    porId("contadorOS").textContent = ordens.length + " ativa(s)";

    const notificacao = porId("notifOS");
    notificacao.textContent = ordens.length;
    notificacao.hidden = ordens.length === 0;
}

formOS.addEventListener("submit", evento => {
    evento.preventDefault();

    let primeiroInvalido = null;

    Object.keys(camposOS).forEach(nome => {
        camposTocados.add(nome);
        const valido = validarCampoOS(nome, true);
        if (!valido && !primeiroInvalido) primeiroInvalido = camposOS[nome].campo;
    });

    if (primeiroInvalido) {
        mensagemOS("Corrija os campos destacados para emitir a OS.", true);
        primeiroInvalido.focus();
        return;
    }

    const dados = coletarDadosOS();
    const ordens = carregarOrdens();

    const novaOS = {
        numero: proximoNumeroOS(ordens),
        equipamento: dados.equipamento,
        prioridade: dados.prioridade,
        nome: limparTexto(dados.nome),
        email: limparTexto(dados.email),
        telefone: limparTexto(dados.telefone),
        diagnostico: limparTexto(dados.diagnostico),
        criadaEm: new Date().toISOString()
    };

    ordens.push(novaOS);
    gravarStorage(CHAVES.ordens, ordens);

    formOS.reset();
    removerStorage(CHAVES.rascunhoOS);
    resetarVisualCampos();
    atualizarContador();
    renderizarOrdens();

    mensagemOS("Ordem de serviço " + novaOS.numero + " emitida com sucesso.");
});

porId("salvarRascunho").addEventListener("click", salvarRascunhoOS);
porId("limparOS").addEventListener("click", limparFormularioOS);

function abrirOS(idEquipamento, prioridade) {
    irParaTela("ordens", true);

    if (idEquipamento) {
        camposOS.equipamento.campo.value = idEquipamento;
        camposTocados.add("equipamento");
        validarCampoOS("equipamento", true);
    }

    if (prioridade) {
        camposOS.prioridade.campo.value = prioridade;
        camposTocados.add("prioridade");
        validarCampoOS("prioridade", true);
    }

    mensagemOS("");

    const proximo = Object.values(camposOS).find(({ campo }) => !campo.value);
    if (proximo) proximo.campo.focus();
}

const formCom = porId("formCom");

const camposCom = {
    titulo:      { campo: porId("comTitulo"),      erro: porId("erroComTitulo") },
    responsavel: { campo: porId("comResponsavel"), erro: porId("erroComResponsavel") },
    texto:       { campo: porId("comTexto"),       erro: porId("erroComTexto") }
};

const regrasCom = {
    titulo(valor) {
        const t = limparTexto(valor);
        if (!t) return "Informe o título da diretriz.";
        if (t.length < 5) return "O título deve ter pelo menos 5 caracteres.";
        return "";
    },
    responsavel(valor) {
        return limparTexto(valor) ? "" : "Informe o responsável pela publicação.";
    },
    texto(valor) {
        const t = limparTexto(valor);
        if (!t) return "Descreva a instrução operacional.";
        if (t.length < 15) return "A instrução deve ter pelo menos 15 caracteres.";
        return "";
    }
};

function validarCampoCom(nome) {
    const { campo, erro } = camposCom[nome];
    const mensagem = regrasCom[nome](campo.value);
    erro.textContent = mensagem;
    campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
    campo.classList.toggle("valido", !mensagem);
    return mensagem === "";
}

Object.keys(camposCom).forEach(nome => {
    const { campo } = camposCom[nome];
    campo.addEventListener("input", () => {
        validarCampoCom(nome);
        mensagemCom("");
    });
    campo.addEventListener("blur", () => validarCampoCom(nome));
});

function mensagemCom(texto, erro) {
    const caixa = porId("mensagemCom");
    caixa.textContent = texto;
    caixa.classList.toggle("erro", Boolean(erro));
}

function carregarComunicados() {
    let lista = lerStorage(CHAVES.comunicados, null);

    if (!Array.isArray(lista)) {
        const hoje = new Date();
        const a = new Date(hoje); a.setHours(19, 45, 0, 0);
        const b = new Date(hoje); b.setHours(14, 0, 0, 0);

        lista = [
            {
                categoria: "engenharia",
                titulo: "Redirecionamento Temporário de Lote — Célula R-01 para R-05",
                texto: "Devido ao sobreaquecimento do transformador no Robô R-01, o lote #442 de chassis deve ser absorvido pela célula FANUC R-05 até a conclusão da Ordem de Serviço.",
                autor: "Eng. Rodrigo Rabenhorst",
                criadoEm: a.toISOString()
            },
            {
                categoria: "nr12",
                titulo: "Inspeção Obrigatória de Cortinas de Luz NR-12 (Estamparia)",
                texto: "Antes de rearmar qualquer prensa hidráulica após manutenção corretiva, validar o teste de intertravamento óptico junto ao líder de turno.",
                autor: "Segurança do Trabalho",
                criadoEm: b.toISOString()
            }
        ];
        gravarStorage(CHAVES.comunicados, lista);
    }

    return lista;
}

function criarItemComunicado(aviso) {
    const categoria = CATEGORIAS[aviso.categoria] ? aviso.categoria : "engenharia";

    const item = criar("li", "item-comunicado");

    const topo = criar("div", "comunicado-topo");
    topo.appendChild(criar("span", "pill-categoria " + categoria, CATEGORIAS[categoria]));
    const hora = criar("time", "", formatarQuando(aviso.criadoEm));
    hora.dateTime = aviso.criadoEm;
    topo.appendChild(hora);
    item.appendChild(topo);

    item.appendChild(criar("h4", "", String(aviso.titulo)));
    item.appendChild(criar("p", "", String(aviso.texto)));

    const autor = criar("p", "comunicado-autor", "Publicado por: ");
    autor.appendChild(criar("strong", "", String(aviso.autor)));
    item.appendChild(autor);

    return item;
}

function renderizarComunicados() {
    const lista = porId("listaComunicados");
    lista.textContent = "";

    const avisos = carregarComunicados();

    if (avisos.length === 0) {
        lista.appendChild(criar("li", "lista-vazia", "Nenhum comunicado publicado. Registre a primeira diretriz no formulário."));
        return;
    }

    avisos.slice().reverse().forEach(aviso => lista.appendChild(criarItemComunicado(aviso)));
}

formCom.addEventListener("submit", evento => {
    evento.preventDefault();

    let primeiroInvalido = null;
    Object.keys(camposCom).forEach(nome => {
        if (!validarCampoCom(nome) && !primeiroInvalido) primeiroInvalido = camposCom[nome].campo;
    });

    if (primeiroInvalido) {
        mensagemCom("Corrija os campos destacados para publicar.", true);
        primeiroInvalido.focus();
        return;
    }

    const avisos = carregarComunicados();
    avisos.push({
        categoria: porId("comCategoria").value,
        titulo: limparTexto(camposCom.titulo.campo.value),
        texto: limparTexto(camposCom.texto.campo.value),
        autor: limparTexto(camposCom.responsavel.campo.value),
        criadoEm: new Date().toISOString()
    });
    gravarStorage(CHAVES.comunicados, avisos);

    formCom.reset();
    Object.values(camposCom).forEach(({ campo, erro }) => {
        erro.textContent = "";
        campo.removeAttribute("aria-invalid");
        campo.classList.remove("valido");
    });

    renderizarComunicados();
    mensagemCom("Comunicado publicado no mural da planta.");
});

function iniciar() {
    montarSeletorSetor();
    montarSeletorTrocarAtivo();
    montarSeletorEquipamento();

    atualizarIndicadores();
    atualizarAlertaCritico();
    renderizarAtivos();
    renderizarDetalhe(ativoAtualId);

    renderizarOrdens();
    recuperarRascunhoOS();
    atualizarContador();

    renderizarComunicados();

    aplicarModo(lerStorage(CHAVES.modo, "tecnico"));

    atualizarRelogio();
    setInterval(atualizarRelogio, 30000);
}

iniciar();
