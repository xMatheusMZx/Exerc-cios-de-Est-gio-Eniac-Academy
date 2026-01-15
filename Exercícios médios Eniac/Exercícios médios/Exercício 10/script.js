function somar() {
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);

    document.getElementById("resultado").innerText = n1 + n2;
}

function subtrair() {
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);

    document.getElementById("resultado").innerText = n1 - n2;
}
