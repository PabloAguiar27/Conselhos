const adviceNumber = document.getElementById("number-advice");
const adviceText = document.getElementById("advice-text");
const btnAdvice = document.getElementById("btn-advice");

async function getAdvice(){
    // 1. Antes de tudo, trava o botão
    btnAdvice.disabled = true; 
    
    try {
        adviceText.innerText = "Seeking Advice...";
        
        // 2. O await faz o código "parar" aqui enquanto espera a internet
        const response = await fetch("https://api.adviceslip.com/advice", {cache: "no-cache"});
        const data = await response.json();
        
        adviceNumber.innerText = `${data.slip.id}`;
        adviceText.innerText = `${data.slip.advice}`;
        
    } catch {
        console.log("Deu ruim");
    } finally {
        // 3. O 'finally' executa SEMPRE, quer dê certo ou erro.
        // É o lugar perfeito para destravar o botão.
        btnAdvice.disabled = false;
    }
}

getAdvice();

btnAdvice.addEventListener("click", getAdvice);
