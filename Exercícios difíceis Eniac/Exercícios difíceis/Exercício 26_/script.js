function calcularMedia() {
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let nota3 = Number(document.getElementById("nota3").value);

    if (!nota1 || !nota2 || !nota3) {
        document.getElementById("resultado").innerText = "Preencha todas as notas!";
        return;
    }

    let media = (nota1 + nota2 + nota3) / 3;
    let resultado = document.getElementById("resultado");

    if (media >= 7) {
        resultado.innerText = `Média: ${media.toFixed(2)} - Aprovado ✅`;
        resultado.style.color = "green";
    } else {
        resultado.innerText = `Média: ${media.toFixed(2)} - Reprovado ❌`;
        resultado.style.color = "red";
    }
}
