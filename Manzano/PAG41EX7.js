let n1 = parseInt(prompt("Digite o 1º número:"))
let n2 = parseInt(prompt("Digite o 2º número:"))
let n3 = parseInt(prompt("Digite o 3º número:"))
let n4 = parseInt(prompt("Digite o 4º número:"))

let num
for (let i = 1; i <= 4; i++) {
    if (i === 1) {
        num = n1
    } else if (i === 2) {
        num = n2
    } else if (i === 3) {
        num = n3
    } else {
        num = n4
    }

    if (num % 2 === 0 && num % 3 === 0) {
        window.alert(num + " é divisível por 2 e 3")
    }
}