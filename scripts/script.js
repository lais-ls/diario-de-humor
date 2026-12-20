const emojiBotao = document.querySelector('.emoji-botao');
const salvarBotao = document.querySelector('#salvar-botao');
const motivoHoje = document.querySelector('#motivo-hoje');
const desejoAmanha = document.querySelector('#desejo-amanha');

emojiBotao.addEventListener("click", () => {
    emojiBotao.classList.toggle("selecionado");
});



const emojis = document.querySelectorAll(".emoji-botao");
let humorEscolhido = null;
let dataHoje = new Date();

emojis.forEach(selecionarEmoji);

function selecionarEmoji(item){
    item.addEventListener("click", () => {
        emojis.forEach((emojiBotao) => {
            emojiBotao.classList.remove("selecionado");
        });

        item.classList.add("selecionado");

        humorEscolhido = item.dataset.humor;
        console.log(humorEscolhido);
    });
}

function registrarDia(item){
    item.addEventListener("click", () => {
        let registroHoje = {
            data: new Date().toLocaleDateString('pt-br'),
            humor: humorEscolhido,
            motivo: motivoHoje.value,
            desejo: desejoAmanha.value,
        }
        console.log(registroHoje)
    });
}

registrarDia(salvarBotao);