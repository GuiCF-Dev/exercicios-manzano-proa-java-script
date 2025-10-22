let n1 = parseInt(prompt("Digite o 1º número:"))
let n2 = parseInt(prompt("Digite o 2º número:"))
let n3 = parseInt(prompt("Digite o 3º número:"))
let n4 = parseInt(prompt("Digite o 4º número:"))
let n5 = parseInt(prompt("Digite o 5º número:"))

let num, maior, menor
for (let i = 1; i <= 5; i++) {
    if (i === 1) {
        num = n1
        maior = num
        menor = num
    } else if (i === 2) {
        num = n2
    } else if (i === 3) {
        num = n3
    } else if (i === 4) {
        num = n4
    } else {
        num = n5
    }

    if (num > maior) {
        maior = num
    }
    if (num < menor) {
        menor = num
    }
}

window.alert("O maior número é: " + maior)
window.alert("O menor número é: " + menor)