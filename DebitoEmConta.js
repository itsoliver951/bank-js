let saldo = 1500;

function debitar(valor) {
    if (valor <=0) {
        console.log("Valor inválido")
    } else if (valor <= saldo) {
         saldo = saldo - valor
         console.log(" Debito realizado. Novo saldo " + saldo)
    } else {
        console.log("Saldo insuficiente. Novo Saldo é: "+ saldo)
    } 
}

debitar(2000)