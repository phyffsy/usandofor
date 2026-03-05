const btn = document.getElementById("BTN");

btn.addEventListener("click" , gerarTexto);


function gerarTexto(){
    const valor = document.getElementById("nvezes").value
    for (let i = 1; i <=valor; i++) {
        texto = document.createElement("h1");
        texto.textContent = "2E a melhor sala do senai";
        document.body.appendChild(texto);
        
    }
    
}


