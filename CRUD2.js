let cidades = []

// Create = criar cidade
function criarCidade(cidade) {
  cidades.push(cidade)
}

// Read = lstar cidades
function listarCidade() {
  cidades.forEach(function(cidade, indice) {
    console.log(`${indice}: ${cidade}`);
  });
}

// U = 
function atualizarCidade(index, novaCidade) {
  if (index >= 0 && index < cidades.length) {
    cidades[index] = novaCidade;
  } else {
    console.log("Index inválido");
  }
}

// D = deletar cidade

function deletarCidade (index) {
  if (index >= 0 && index < cidades.length) {
    cidades.splice(index, 1);
  } else {
        console.log("Index inválido");
  }
} 


criarCidade("São Paulo")
criarCidade("Manaus")
criarCidade("Argentina")
criarCidade("Brasilia")
criarCidade("Recife")

listarCidade()

atualizarCidade(1, "Rio")

console.log("lista atualizada: ")

listarCidade()

console.log("lista final: ")

deletarCidade(0)
listarCidade()