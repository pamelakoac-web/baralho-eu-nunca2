
const cards = [
"Eu nunca dei um beijo em público.",
"Eu nunca mandei mensagem pro ex.",
"Eu nunca dormi sem roupa.",
"Eu nunca tive um crush em alguém famoso.",
"Eu nunca fiquei com alguém em uma festa.",
"Eu nunca stalkeei alguém antes de ficar com a pessoa.",
"Eu nunca menti sobre quantas pessoas já fiquei.",
"Eu nunca flertei com alguém só por diversão.",
"Eu nunca recebi uma cantada e fiquei sem reação.",
"Eu nunca beijei mais de uma pessoa na mesma noite.",
"Eu nunca mandei uma foto provocante.",
"Eu nunca fiquei com alguém mais velho.",
"Eu nunca fiquei com alguém do trabalho.",
"Eu nunca fiz algo em um carro.",
"Eu nunca tive um sonho proibido.",
"Eu nunca fiquei com alguém e me arrependi no dia seguinte.",
"Eu nunca experimentei algo diferente na cama.",
"Eu nunca recebi uma mensagem quente e gostei.",
"Eu nunca fiquei com alguém só pela química.",
"Eu nunca fiquei com alguém comprometido (sem saber).",
"Eu nunca realizei uma fantasia sexual.",
"Eu nunca gravei algo íntimo.",
"Eu nunca usei brinquedinhos ou acessórios.",
"Eu nunca fiz algo em um lugar público e quase fui pega.",
"Eu nunca tive um amigo com benefícios.",
"Eu nunca pensei em outra pessoa durante algo.",
"Eu nunca usei vendas ou algemas.",
"Eu nunca tive vontade de ficar com duas pessoas ao mesmo tempo.",
"Eu nunca fiquei com alguém só pra me vingar.",
"Eu nunca participei de algo a três."
];

let remaining = [...cards];
const cardDiv = document.getElementById("card");
const btn = document.getElementById("nextBtn");
const flipSound = document.getElementById("flipSound");

function showCard() {
    if(remaining.length === 0){
        cardDiv.textContent = "Fim do baralho! Reinicie para jogar novamente.";
        return;
    }
    const idx = Math.floor(Math.random() * remaining.length);
    const cardText = remaining[idx];
    remaining.splice(idx, 1); // remove para não repetir
    cardDiv.textContent = cardText;
    cardDiv.classList.remove("show");
    void cardDiv.offsetWidth; // restart animation
    cardDiv.classList.add("show");
    flipSound.play();
}

cardDiv.addEventListener("click", showCard);
btn.addEventListener("click", showCard);
