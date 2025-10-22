let maior = 0
let menor = 0

while (true) {
    let valor = parseInt(prompt("Digite um valor inteiro (negativo para parar):"))

    if (valor < 0) {
        break
    }

    if (valor === 0 && maior === 0 && menor === 0) {
        maior = valor
        menor = valor
    } else {
        if (valor > maior) {
            maior = valor
        }
        if (valor < menor || menor === 0) {
            menor = valor
        }
    }
}

window.alert("O maior valor informado foi: " + maior)
window.alert("O menor valor informado foi: " + menor)