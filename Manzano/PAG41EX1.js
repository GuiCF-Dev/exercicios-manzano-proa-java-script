let a = parseInt(prompt("Digite o valor de A:"))
let b = parseInt(prompt("Digite o valor de B:"))

let diferenca

if (a > b) {
    diferenca = a - b
} else {
    diferenca = b - a
}

window.alert("A diferença do maior pelo menor é: " + diferenca)
