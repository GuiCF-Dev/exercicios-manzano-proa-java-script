let cotacao = parseFloat(prompt("Digite a cotação do dólar:"))
let dolar = parseFloat(prompt("Digite a quantidade de dólares:"))

let reald = dolar * cotacao

window.alert("O valor em reais é: R$ " + reald.toFixed(2))
