function verificar() {

    let numero = document.getElementById("numero").value;
    let resultado = document.getElementById("resultado");

    if (numero % 2 == 0) {
        resultado.innerHTML = "Resposta: " +numero+ " é Par.";
    } else {
        resultado.innerHTML = "Resposta: " +numero+ " é Ímpar.";
    }

}