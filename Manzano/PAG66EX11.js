let num1 = 1

while (num1 <= 10) {
    let resto = num1 - 2 * parseInt(num1 / 2)
    if (resto !== 0) {
        let fatorial = 1
        let num2 = 1
        while (num2 <= num1) {
            fatorial = fatorial * num2
            num2 = num2 + 1
        }
        window.alert("Fatorial de " + num1 + " = " + fatorial)
    }
    num1 = num1 + 1
}