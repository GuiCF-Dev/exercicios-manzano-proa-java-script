let i = 50
let soma = 0
let contador = 0

while (i <= 70) {
    if (i % 2 === 0) {
        soma = soma + i
        contador = contador + 1
    }
    i = i + 1
}

let media = soma / contador

window.alert("A soma dos números pares de 50 a 70 é: " + soma)
window.alert("A média dos números pares de 50 a 70 é: " + media.toFixed(2))