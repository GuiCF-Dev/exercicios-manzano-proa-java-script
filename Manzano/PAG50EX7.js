let i = 1

while (i <= 10) {
    let resto = i - 2 * parseInt(i / 2)
    if (resto !== 0) {
        let fatorial = 1
        let j = 1
        while (j <= i) {
            fatorial = fatorial * j
            j = j + 1
        }
        window.alert("Fatorial de " + i + " = " + fatorial)
    }
    i = i + 1
}
