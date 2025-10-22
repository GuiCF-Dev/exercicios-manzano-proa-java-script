let totalArea = 0
let resposta = "SIM"

while (resposta === "SIM") {
    let nome = prompt("Digite o nome do cômodo:")
    let largura = parseFloat(prompt("Digite a largura do cômodo:"))
    let comprimento = parseFloat(prompt("Digite o comprimento do cômodo:"))

    let area = largura * comprimento
    window.alert("A área do cômodo " + nome + " é: " + area.toFixed(2))
    totalArea = totalArea + area

    resposta = prompt("Deseja continuar calculando novos cômodos? (SIM/NAO)").toUpperCase()
}

window.alert("A área total da residência é: " + totalArea.toFixed(2))