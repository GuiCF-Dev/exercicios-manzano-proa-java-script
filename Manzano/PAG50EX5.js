let soma = 0
let i = 1

while (i <= 15) {
    let valor = parseInt(prompt("Digite o " + i + "º valor:"))

    let fatorial = 1
    let j = 1
    while (j <= valor) {
        fatorial = fatorial * j
        j = j + 1
    }

    soma = soma + fatorial
    i = i + 1
}

window.alert("O somatório dos fatoriais é: " + soma)