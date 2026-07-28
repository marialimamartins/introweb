//listas são o mesmo que vetrores e arrays
//dicionários são o mesmo que objetos

//EXEMPLO DE UM OBJETO JS

const prod = {
  //nome do objeto
  id: 1, // atributo id
  nome: "Smartphone", // atributo nome
  preco: 1500,
  categoria: "Eletrônicos",
  imagem: "https://via.placeholder.com/150",
};

//EXEMPLO DE UM ARRAY DE OBJETOS

const produtos = [
  //lista ou vetor ou array
  {
    //dicionário ou objeto
    id: 1,
    nome: "Smartphone",
    preco: 1500,
    categoria: "Eletrônicos",
    imagem: "https://via.placeholder.com/150",
  },
  {
    id: 2,
    nome: "Camiseta",
    preco: 80,
    categoria: "Roupas",
    imagem: "https://via.placeholder.com/150",
  },
  {
    id: 3,
    nome: "Relógio",
    preco: 250,
    categoria: "Acessórios",
    imagem: "https://via.placeholder.com/150",
  },
  {
    id: 4,
    nome: "Tv",
    preco: 4000,
    categoria: "Eletrônicos",
    imagem: "https://via.placeholder.com/150",
  },
];

//MANIPULANDO ARRAYS E OBJETOS

// console.log(produtos) //exibe tudo(não da pra usar com crase)
// console.log(produtos[0]) // exibe o dicionário 0 da lista
// console.log(produtos[0].nome) // exibe apenas o atributo do dicionário 0 da lista produtos
// console.log(`Nome do produto: ${produtos[0].nome} - Categoria: ${produtos[0].categoria}`) //da pra usar com crase quando é atributo específica

//FOR PARA PERCORRER O VETOR DE OBJETOS

// for(let i = 0; i < produtos.length; i++){
//     console.log(`Nome do produto: ${produtos[i].nome} - Categoria: ${produtos[i].categoria}`)
// }

//USANDO O MÉTODO DESTRUCTURING (desconstruindo)

// const {nome, categoria} = produtos[0];
// console.log(`Produto: ${nome}, Categoria: ${categoria}`)

//USANDO FOR COM DESTRUCTURING

// for (let i = 0; i < produtos.length; i++){
//     const {nome, categoria} = produtos[i];
//     console.log(`Produto: ${nome}, Categoria: ${categoria}`)
// }

//UTILIZANDO O DESTRUCTURING EM ARRAYS

function filtrarPorCategoria(categoria) {
  return produtos.filter((produto) => produto.categoria === categoria);
}
console.log("ELETRONICOS:")
const eletronicos = filtrarPorCategoria("Eletrônicos");
console.log(eletronicos);
console.log("ROUPAS:")
const roupas = filtrarPorCategoria("Roupas");
console.log(roupas)
