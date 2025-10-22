let termo1 = 1
let termo2 = 1
let i = 3

window.alert("Termo 1: " + termo1)
window.alert("Termo 2: " + termo2)

while (i <= 15) {
    let proximo = termo1 + termo2
    window.alert("Termo " + i + ": " + proximo)
    termo1 = termo2
    termo2 = proximo
    i = i + 1
}