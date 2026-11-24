// Seleciona todos os botões de navegação
const botoesNavegacao = document.querySelectorAll(".nav-item");

// Seleciona todas as telas
const telas = document.querySelectorAll(".tela");

// Percorre os botões
botoesNavegacao.forEach(botao => {

    botao.addEventListener("click", () => {

        // Identifica a tela correspondente ao botão
        const telaSelecionada = botao.dataset.tela;

        // Remove o azul de todos os botões
        botoesNavegacao.forEach(item => {
            item.classList.remove("ativo");
        });

        // Adiciona o azul ao botão clicado
        botao.classList.add("ativo");

        // Esconde todas as telas
        telas.forEach(tela => {
            tela.hidden = true;
            tela.classList.remove("ativa");
        });

        // Exibe somente a tela selecionada
        const telaAtiva = document.getElementById(telaSelecionada);

        if (telaAtiva) {
            telaAtiva.hidden = false;
            telaAtiva.classList.add("ativa");
        }

    });

});