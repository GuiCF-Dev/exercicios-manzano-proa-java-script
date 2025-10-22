let numero = parseInt(prompt("Digite um número para ver a tabuada:"))

for (let i = 1; i <= 10; i++) {
    let resultado = numero * i
    window.alert(numero + " x " + i + " = " + resultado)
}