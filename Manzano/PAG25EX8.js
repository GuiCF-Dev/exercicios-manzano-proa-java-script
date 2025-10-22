let comprimento = parseFloat(prompt("Digite o comprimento da caixa:"))
let largura = parseFloat(prompt("Digite a largura da caixa:"))
let altura = parseFloat(prompt("Digite a altura da caixa:"))

let volume = comprimento * largura * altura

window.alert("O volume da caixa retangular é: " + volume.toFixed(2))
