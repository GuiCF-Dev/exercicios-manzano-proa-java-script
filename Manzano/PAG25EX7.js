let a = parseInt(prompt("Digite o valor de A:"))
let b = parseInt(prompt("Digite o valor de B:"))
let c = parseInt(prompt("Digite o valor de C:"))
let d = parseInt(prompt("Digite o valor de D:"))

let i = 1
do {
    let soma, mult

    if (i == 1) {
        soma = a + b
        mult = a * b
    } else if (i == 2) {
        soma = a + c
        mult = a * c
    } else if (i == 3) {
        soma = a + d
        mult = a * d
    } else if (i == 4) {
        soma = b + c
        mult = b * c
    } else if (i == 5) {
        soma = b + d
        mult = b * d
    } else {
        soma = c + d
        mult = c * d
    }

    window.alert("Par " + i + ": soma = " + soma + " | multiplicação = " + mult)
    i++
} while (i <= 6)
