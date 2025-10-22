let valor = parseFloat(prompt("Digite o valor da prestação:"))
let taxa = parseFloat(prompt("Digite a taxa de juros (%):"))
let tempo = parseFloat(prompt("Digite o tempo em atraso (em meses):"))

let prestacao = valor + (valor * taxa / 100) * tempo

window.alert("O valor da prestação em atraso é: " + prestacao.toFixed(2))
