let i = 1
let soma = 0

while (i <= 10) {
    let valor = parseFloat(prompt("Digite o " + i + "º valor:"))
    soma = soma + valor
    i = i + 1
}

let media = soma / 10

window.alert("O somatório é: " + soma.toFixed(2))
window.alert("A média é: " + media.toFixed(2))