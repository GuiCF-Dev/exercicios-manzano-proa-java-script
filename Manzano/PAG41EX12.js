let nome = prompt("Digite seu nome:")
let sexo = prompt("Digite seu sexo (M/F):")

if (sexo === "M" || sexo === "m") {
    window.alert("Ilmo Sr. " + nome)
} else {
    window.alert("Ilma Sra. " + nome)
}