// Os dados existem, mas não aparecem na tela (O problema inicial)
const filmes = [
  { id: 1, titulo: "O Senhor dos Anéis", diretor: "Peter Jackson", ano: 2001 },
  { id: 2, titulo: "Matrix", diretor: "Lana e Lilly Wachowski", ano: 1999 },
  {
    id: 3,
    titulo: "De Volta para o Futuro",
    diretor: "Robert Zemeckis",
    ano: 1985,
  },
];

// Aplique as soluções necessárias abaixo desta linha!

console.log("Início da atividade Manipulação do DOM");

//ETAPA 1 -SELECIONANDO ELEMENTOS

const container = document.getElementById("lista-filmes");

//ETAPA 2 - LAÇO DE REPETIÇÃO

filmes.forEach((filme) => {
  //ETAPA 3 - CRIANDO ELEMENTOS
  const card = document.createElement("div"); // toda vez que rodar esse laço cria uma div que vai ser um cartãozinho do filme do dicionário de filmes lá de cima
  card.classList.add("filme-card"); //adiciona uma classe pra esses cartões criados pra podermos mexer com eles no css

  //ETAPA 4 - ALTERANDO CONTEÚDO //insere com oinnerhtml tags dentro do html na memória 
  card.innerHTML = ` 
        <h3>${filme.titulo}</h3>
        <p>Diretor: ${filme.diretor}</p>
        <p>Ano: ${filme.ano}</p>
    `;
  //ETAPA 5 - INSERINDO NO DOM 
  container.appendChild(card); //isso sim faz aparecer na tela

}); //fim do forEach

//ETAPA 6 - MANIPULANDO CLASSES 
const primeiroFilme = document.querySelector(".filme-card"); //O querySelector pega apenas o primeiro que ele vê
primeiroFilme.classList.add("destaque");

//ETAPA 7 - REMOVER ELEMENTO
const todosOsFilmes = document.querySelectorAll(".filme-card");
const ultimoFilme = todosOsFilmes[2]; //O ultimo filme
ultimoFilme.remove();
