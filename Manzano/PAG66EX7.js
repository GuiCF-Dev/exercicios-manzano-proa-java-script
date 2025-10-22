let num1 = 0

while (num1 <= 15) {
    let resultado = 1

    if (num1 > 0) {
        let num2 = 1
        while (num2 <= num1) {
            resultado = resultado * 3
            num2 = num2 + 1
        }
    }

    window.alert("3 ^ " + num1 + " = " + resultado)
    num1 = num1 + 1
}