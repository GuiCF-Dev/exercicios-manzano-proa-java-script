let num1 = parseInt(prompt("Digite o dividendo:"))
let num2 = parseInt(prompt("Digite o divisor:"))

let quociente = 0

while (true) {
    if (num1 < num2) {
        break
    }
    num1 = num1 - num2
    quociente = quociente + 1
}

window.alert("O quociente da divisão é: " + quociente)