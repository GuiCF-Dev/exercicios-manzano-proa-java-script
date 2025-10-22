let total = 0
let contador = 0

while (true) {
    let valor = parseFloat(prompt("Digite um valor (negativo para parar):"))

    if (valor < 0) {
        break
    }

    total = total + valor
    contador = contador + 1
}

if (contador > 0) {
    window.alert("Somatório: " + total.toFixed(2))
    window.alert("Média: " + (total / contador).toFixed(2))
    window.alert("Total de valores lidos: " + contador)
} else {
    window.alert("Nenhum valor positivo foi informado.")
}