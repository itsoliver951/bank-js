//const palavra = "psicologia é muito bom"

//console.log(palavra.includes("psicologia"))

//console.log(palavra.indexOf("b"))

//console.log(palavra.startsWith("joão"))

//console.log(palavra.endsWith("bom"))
//let palavras = palavra.split(" ")
//console.log(palavras[palavras.length-1])

//console.log(palavra.substring(2,5))

const cpf = "123.123.123-12"

//console.log(cpf.includes("."))
//console.log(cpf.indexOf("3"))

/*if (cpf.includes("-") && cpf.indexOf("-")===11) {
    console.log(`O ${cpf} está correto!`)
}*/


if (cpf.length===14 && 
    cpf[3]=== "." &&
    cpf[7] === "." &&
    cpf [11] === "-"
) {
    console.log(`O ${cpf} está correto!`)
} else {
    console.log("Erro")
}

