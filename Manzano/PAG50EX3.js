let i = 1

while (i < 200) {
    let resto = i - 4 * Math.floor(i / 4)
    if (resto === 0) {
        window.alert(i)
    }
    i = i + 1
}