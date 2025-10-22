let celsius = 10

while (celsius <= 100) {
    let fahrenheit = (9 * celsius + 160) / 5
    window.alert(celsius + "°C = " + fahrenheit.toFixed(1) + "°F")
    celsius = celsius + 10
}