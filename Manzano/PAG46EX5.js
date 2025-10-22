let expoente = 0

while (expoente <= 15) {
    let resultado = 1
    let i = 1
    while (i <= expoente) {
        resultado = resultado * 3
        i = i + 1
    }
    window.alert("3 ^ " + expoente + " = " + resultado)
    expoente = expoente + 1
}