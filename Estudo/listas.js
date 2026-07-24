let nomes = ["João", "Maria", "José"]

nomes.push("Kaio")

console.log(nomes[0])

/*for(let i = 0; i < nomes.length;i++) {
    let nome = nomes[i]
    console.log(nome)
}

for(let nome of nomes) {
    console.log(nome)
}*/

nomes[1] = null

/*nomes.forEach(nome => {
    console.log(nome)
});*/



for(let i = 0; i < nomes.length;i++) {
    let nome = nomes[i] 
    if (nome === "Kaio") {
        console.log(i)
    }
}

let nome = "Matheus"

function adicionar () {
    nomes = nomes + nome
}