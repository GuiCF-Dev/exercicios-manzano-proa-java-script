let maior = 0
let menor = 0
let contador = 0

while (true) {
    let num1 = parseInt(prompt("Digite um valor positivo (negativo para parar):"))

    if (num1 < 0) {
        break
    }

    if (contador === 0) {
        maior = num1
        menor = num1
    } else {
        if (num1 > maior) {
            maior = num1
        }
        if (num1 < menor) {
            menor = num1
        }
    }

    contador = contador + 1
}

window.alert("O maior valor informado foi: " + maior)
window.alert("O menor valor informado foi: " + menor)