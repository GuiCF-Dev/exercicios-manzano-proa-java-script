let tempo = parseFloat(prompt("Digite o tempo gasto na viagem (em horas):"))
let velocidade = parseFloat(prompt("Digite a velocidade média (em Km/h):"))

let distancia = tempo * velocidade
let litros_usados = distancia / 12

window.alert("Velocidade média: " + velocidade.toFixed(2) + " Km/h")
window.alert("Tempo gasto: " + tempo.toFixed(2) + " horas")
window.alert("Distância percorrida: " + distancia.toFixed(2) + " Km")
window.alert("Litros de combustível usados: " + litros_usados.toFixed(2))