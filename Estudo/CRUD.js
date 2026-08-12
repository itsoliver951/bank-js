let nomes = [];

// C = adicionar novo nome
function criarNome(nome) {
  nomes.push(nome);
}

// R = listar nomes
// Dúvida: nomes.forEach(function(nome, indice)

function listarNomes() {
  nomes.forEach(function(nome, indice) {
    console.log(`${indice}: ${nome}`);
  });
}

// U = atualizar nomes
function atualizarNome(indice, novoNome) {
  if (indice >= 0 && indice < nomes.length) {
    nomes[indice] = novoNome;
  } else {
    console.log("Nome não encontrado.");
  }
}

// D = apagar nome
function deletarNome(indice) {
  if (indice >= 0 && indice < nomes.length) {
    nomes.splice(indice, 1);
  } else {
    console.log("Nome não encontrado.");
  }
}

// Testando o CRUD
criarNome("João");
criarNome("Maria");
criarNome("Carlos");

listarNomes();

atualizarNome(1, "Mariana");

deletarNome(0);

console.log("Lista final:");
listarNomes();