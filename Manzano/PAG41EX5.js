let a = parseFloat(prompt("Digite o valor de A:"))
let b = parseFloat(prompt("Digite o valor de B:"))
let c = parseFloat(prompt("Digite o valor de C:"))

if (a === 0) {
    window.alert("Não é equação de 2º grau. A deve ser diferente de zero.")
} else {
    let delta = (b * b) - (4 * a * c)
    if (delta < 0) {
        window.alert("Não existem raízes reais.")
    } else {
        let raizDelta = delta ** 0.5
        let raiz1 = (-b + raizDelta) / (2 * a)
        let raiz2 = (-b - raizDelta) / (2 * a)
        window.alert("As raízes da equação são: " + raiz1.toFixed(2) + " e " + raiz2.toFixed(2))
    }
}
