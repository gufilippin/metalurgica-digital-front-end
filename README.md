# Metalúrgica Digital — Interface Homem-Máquina (IHM)

Projeto acadêmico desenvolvido para o **Curso Técnico em Informática para Internet**, do SESI SENAI — Unidade Maravilha, na unidade curricular **Codificação para Front-End**.

A aplicação apresenta uma interface web para acompanhamento demonstrativo de equipamentos de uma planta metalúrgica. O sistema reúne informações de operação, indicadores, alertas, ordens de serviço e comunicados em uma única IHM, com foco na organização das informações e na facilidade de uso por profissionais de manutenção e engenharia.

## Objetivo do projeto

Reconstruir a interface de monitoramento de uma planta industrial utilizando tecnologias de front-end, considerando a experiência de dois perfis de uso:

- **Técnico de manutenção:** acesso rápido aos alertas, informações dos equipamentos e abertura de ordens de serviço, considerando o uso em tablet no ambiente fabril.
- **Engenheiro de produção:** consulta aos indicadores, filtros de equipamentos e comunicados para acompanhamento e registro de decisões operacionais.

## Funcionalidades

### 1. Monitoramento e alertas

- Exibição de seis equipamentos industriais cadastrados em dados estáticos no JavaScript.
- Indicadores gerais da planta, incluindo OEE e quantidade de ativos por estado.
- Destaque para situações críticas e alertas de atenção.
- Busca por nome ou código do equipamento.
- Filtros combinados por setor e estado operacional.
- Mensagem de estado vazio e opção para redefinir os filtros.

### 2. Detalhes do equipamento

- Identificação do equipamento, setor e estado operacional.
- Apresentação de leituras de telemetria, como temperatura, corrente, ciclos e vibração.
- Ficha com especificações técnicas.
- Histórico de eventos e alertas.
- Acesso à abertura de uma ordem de serviço vinculada ao equipamento selecionado.

### 3. Ordens de Serviço (OS)

- Formulário para selecionar equipamento e prioridade, além de informar solicitante, e-mail, telefone e diagnóstico.
- Validação dos campos durante o preenchimento e no envio.
- Verificação do formato do e-mail, quantidade mínima de dígitos do telefone e tamanho mínimo do diagnóstico.
- Salvamento de rascunho no armazenamento local do navegador e recuperação após recarregar a página.
- Emissão e listagem de ordens de serviço no próprio sistema.

### 4. Comunicados e decisões

- Mural de comunicados entre Engenharia e Manutenção.
- Publicação de avisos com título, responsável, instrução e categoria.
- Categorias disponíveis: Decisão de Engenharia, Segurança / NR-12 e Passagem de Turno.
- Validação dos campos e armazenamento local dos comunicados publicados.

### Modos de operação

A interface permite alternar entre o **Modo Técnico** e o **Modo Engenheiro**. A opção selecionada é mantida no navegador para a próxima visita.

## Tecnologias utilizadas

- **HTML5:** estrutura das páginas, formulários e elementos semânticos.
- **CSS3:** identidade visual, organização dos componentes e adaptação para diferentes tamanhos de tela.
- **JavaScript:** navegação entre telas, dados dos equipamentos, filtros, indicadores, validações e interação com os formulários.
- **localStorage:** armazenamento local de rascunhos, ordens de serviço, comunicados e modo de operação.

O projeto não utiliza framework ou biblioteca externa como requisito para funcionar.

## Organização dos arquivos

```text
Metalurgica-Digital/
├── index.html
├── estilo.css
├── script.js
├── README.md
└── img/
    └── arquivos de ícones utilizados pela interface
```

A pasta `img/` deve conter os arquivos de imagem referenciados no HTML. Mantenha os nomes e caminhos utilizados no código para que os ícones sejam carregados corretamente.

## Como executar

A aplicação funciona diretamente no navegador, sem instalação de dependências e sem servidor back-end.

1. Baixe ou clone o repositório.
2. Mantenha `index.html`, `estilo.css`, `script.js` e a pasta `img/` na estrutura indicada.
3. Abra o arquivo `index.html` em um navegador atualizado.

**Sugestão:** no Visual Studio Code, também é possível abrir a pasta do projeto e executar o `index.html` com a extensão Live Server.

## Dados e armazenamento

Os equipamentos e suas informações iniciais são definidos em estruturas de dados no arquivo `script.js`. As leituras exibidas são demonstrativas: esta versão não recebe dados de sensores físicos nem se conecta a uma infraestrutura IoT real.

As informações criadas durante o uso ficam no `localStorage` do próprio navegador. São utilizados os seguintes registros:

| Chave | Finalidade |
|---|---|
| `ihm_modo` | Modo de operação selecionado. |
| `ihm_os_rascunho` | Rascunho do formulário de Ordem de Serviço. |
| `ihm_os_emitidas` | Ordens de Serviço emitidas. |
| `ihm_comunicados` | Comunicados publicados no mural. |

Como o armazenamento é local, esses registros não são compartilhados automaticamente entre computadores ou navegadores. A limpeza dos dados do navegador também pode apagá-los.

## Acessibilidade e responsividade

Durante a construção da interface, foram consideradas práticas para facilitar a navegação e a leitura:

- Uso de elementos semânticos do HTML, como `header`, `nav`, `main`, `section` e `article`.
- Associação entre rótulos (`label`) e campos dos formulários.
- Estados e mensagens comunicados por atributos ARIA, como `aria-label`, `aria-live`, `aria-current` e `aria-invalid`.
- Link para pular diretamente ao conteúdo principal.
- Destaque visual para o foco de navegação por teclado.
- Mensagens de validação próximas aos campos correspondentes.
- Regras de CSS responsivas para diferentes larguras de tela e consideração à preferência por movimento reduzido.

Essas medidas foram aplicadas como parte do desenvolvimento; não representam, por si só, uma certificação de conformidade integral com a WCAG 2.1.

## Observação sobre o escopo

Esta entrega é um protótipo funcional de front-end para fins educacionais. Não possui back-end, banco de dados externo, autenticação de usuários nem integração real com sensores industriais. Os dados e ações apresentados servem para demonstrar a interface e os comportamentos previstos no projeto.

---

**Curso:** Técnico em Informática para Internet  
**Unidade curricular:** Codificação para Front-End  
**Instituição:** SESI SENAI — Unidade Maravilha  
**Turma:** T TIIN 2026/1 N1
