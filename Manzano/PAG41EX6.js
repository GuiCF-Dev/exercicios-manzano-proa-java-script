let a = parseInt(prompt("Digite o valor de A:"))
let b = parseInt(prompt("Digite o valor de B:"))
let c = parseInt(prompt("Digite o valor de C:"))

let temp
for (let i = 1; i <= 2; i++) {
    if (a > b) {
        temp = a
        a = b
        b = temp
    }
    if (b > c) {
        temp = b
        b = c
        c = temp
    }
}

window.alert("Os números em ordem crescente são: " + a + ", " + b + ", " + c)