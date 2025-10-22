let num1 = parseInt(prompt("Digite um número para ver sua tabuada:"))
let num2 = 1

while (num2 <= 10) {
    let resultado = num1 * num2
    window.alert(num1 + " x " + num2 + " = " + resultado)
    num2 = num2 + 1
}