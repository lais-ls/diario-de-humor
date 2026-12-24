const emojiBotao = document.querySelector('.emoji-botao');
const salvarBotao = document.querySelector('#salvar-botao');
const motivoHoje = document.querySelector('#motivo-hoje');
const desejoAmanha = document.querySelector('#desejo-amanha');
const botaoHistorico = document.querySelector('#mostrar-historico')
const historicoEscondido = document.querySelector('#esconder-historico')

let registros = JSON.parse(localStorage.getItem("registros")) || [];

emojiBotao.addEventListener("click", () => {
    emojiBotao.classList.toggle("selecionado");
});



const emojis = document.querySelectorAll(".emoji-botao");
let humorEscolhido = null;

emojis.forEach(selecionarEmoji);

function selecionarEmoji(item){
    item.addEventListener("click", () => {
        emojis.forEach((emojiBotao) => {
            emojiBotao.classList.remove("selecionado");
        });

        item.classList.add("selecionado");

        humorEscolhido = item.dataset.humor;
    });
}

function registrarDia(item){
    item.addEventListener("click", () => {
        if (humorEscolhido == null){
            console.log("Escolha um humor para salvar");
            return;
        }
        let registroHoje = {
            data: new Date().toLocaleDateString('pt-br'),
            agora: Date.now(),
            humor: humorEscolhido,
            motivo: motivoHoje.value,
            desejo: desejoAmanha.value,
        }
        console.log(registroHoje);

        humorEscolhido = null;
        motivoHoje.value = ""
        desejoAmanha.value = ""

        emojis.forEach((emojiBotao) => {
            emojiBotao.classList.remove("selecionado");
        });

        registros.push(registroHoje)

        localStorage.setItem("registros", JSON.stringify(registros))        // salva mesmo se fechar o navegador
    });
}

registrarDia(salvarBotao);

function adicionarHistorico(){
        let historico = document.querySelector('#historico');
        historico.textContent = "";

        const seteDiasAtras = Date.now() - 7 * 24 * 60 * 60 * 1000;

        const registrosRecentes = registros.filter((item) => {
            return item.agora >= seteDiasAtras;
        })

        registrosRecentes.sort((a, b) => b.agora - a.agora);

        if (registrosRecentes.length == 0){
            const p = document.createElement("p");
            p.textContent = "Nada foi registrado ainda :/";
            historico.append(p);
        } else {
            registrosRecentes.forEach((item) => {
                const p = document.createElement("p");
                p.textContent = `data: ${item.data}\nhumor: ${item.humor}\nmotivo: ${item.motivo}`;
                historico.append(p)
                console.log(historico)
            });
        };
}

botaoHistorico.addEventListener("click", () => {
    adicionarHistorico();
    historicoEscondido.classList.remove("escondido");
    botaoHistorico.classList.toggle("escondido");
});

historicoEscondido.addEventListener("click", () => {
        document.querySelector('#historico').textContent = "";
        historicoEscondido.classList.toggle("escondido");
        botaoHistorico.classList.remove("escondido")
});





