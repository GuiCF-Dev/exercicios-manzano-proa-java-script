let i = 1
let graos = 1
let total = 1

while (i < 64) {
    graos = graos * 2
    total = total + graos
    i = i + 1
}

window.alert("O total de grãos no tabuleiro é: " + total)