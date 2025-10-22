let base = parseInt(prompt("Digite a base:"))
let expoente = parseInt(prompt("Digite o expoente:"))

let resultado = 1
let i = 1
while (i <= expoente) {
    resultado = resultado * base
    i = i + 1
}

window.alert(base + " ^ " + expoente + " = " + resultado)