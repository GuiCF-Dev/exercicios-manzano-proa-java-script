let cotacao = parseFloat(prompt("Digite a cotação do dólar:"))
let reais = parseFloat(prompt("Digite a quantidade de reais:"))

let dolar = reais / cotacao

window.alert("O valor em dólares é: $ " + dolar.toFixed(2))
