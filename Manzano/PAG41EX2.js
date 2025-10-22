let numero = parseInt(prompt("Digite um número inteiro:"))

let modulo

if (numero < 0) {
    modulo = numero * -1
} else {
    modulo = numero
}

window.alert("O módulo do número é: " + modulo)