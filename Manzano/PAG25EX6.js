let a = parseFloat(prompt("Digite o valor de A:"))
let b = parseFloat(prompt("Digite o valor de B:"))

let aux = a
a = b
b = aux

window.alert("Após a troca, o valor de A é: " + a)
window.alert("Após a troca, o valor de B é: " + b)
