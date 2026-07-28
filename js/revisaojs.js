console.log("Olá, Mundo! ");

//Material 16 - Página 07


// constante ---> vaalor não varia
const nomeLoja = "Minha Loja Online";


// let ---> variaveis valor pode ser alterado
let produto1 = "Smarthphone";
let preco1 = 1500;
let emPromocao = true



console.log(`Nome Loja:${nomeLoja}`);

produto1 = "Samsung Galaxy S26";

let promoMsg;
if(emPromocao){
    promoMsg = "Em promoção";
} else{
    promoMsg = "Fora da promoação";
}

console.log(`Produto: ${produto1} | preço = R$ ${preco1.toFixed(2)} | ${promoMsg}`);

//Material 16 - Página 08

//Operadores aritméticos
console.log("----operadores aritmeticos----");
const preco = 299.90;
const desconto = 0.15; // 15%
console.log(`Preço inicial: R$ ${preco} | percentual de desconto: ${desconto}`)
// Calculando o preço final
const valorDesconto = preco * desconto; // 44.985
console.log(`Valor do desconto: R$ ${valorDesconto.toFixed(2)}`);
const precoFinal = preco - valorDesconto; // 254.915
console.log(`preço final: R$ ${precoFinal.toFixed(2)}`);
const frete = 19.90;
console.log(`Frete: R$ ${frete.toFixed(2)}`);
const total = precoFinal + frete; // 274.815
console.log(`Total: R$ ${total.toFixed(2)}`)

//Relacionais e lógicos
console.log("---- Operadores Relacionais e Lógicos----");
const estoque2 = 15;
const emPromocao2 = true;
const precoFinal2 = 254.90;

// Relacionais: ==, !=, >, <, >=, <=
console.log(estoque2 > 0);      // true
console.log(precoFinal2 <= 300) // true

// Lógicos: && (e), || (ou), ! (não)
console.log(estoque2 > 0 && emPromocao2) // true
console.log(estoque2 === 0 || emPromocao2) // true
console.log(!emPromocao2) // false

//Material 16 - página 11

//for listando produtos
//vetor(array)
const produtos = [
"Tênis Running Pro",
"Mochila Sport",
"Camiseta Dry-Fit",
"Meias Esportivas"
];
for (let i = 0; i < produtos.length; i++) {
console.log(`${i + 1}. ${produtos[i]}`);
}

// Saída:
// 1. Tênis Running Pro
// 2. Mochila Sport
// 3. Camiseta Dry-Fit
// 4. Meias Esportivas

//while - controlando estoque

let estoque = 5;
let vendas = 0;
while (estoque > 0) {
    console.log(`Venda realizada! Estoque restante: ${estoque - 1}`);
    estoque--;
    vendas++;
}
console.log(`Total de vendas: ${vendas}`);// Total de vendas: 5


//Material 16 - página 12

//for listando produtos
//produtos2 -> vetor de objetos
const produtos2 = [
{ nome: "Smartphone", preco: 1500 },
{ nome: "Camiseta", preco: 80 },
{ nome: "Relógio", preco: 250 }
];
for (let i = 0; i < produtos2.length; i++) {
    console.log(`Produto: ${produtos2[i].nome} - R$ ${produtos2[i].preco}`);
}


//Material 16 - página 14
//funções

//Declaração de função
function calcularDesconto(preco, percentual){
    const desconto = preco * (percentual /100);
    return preco - desconto;
}
//chamando a função calcularDesconto, passando o preço e o percentual
const final = calcularDesconto(299.90, 15);
console.log(`R$ ${final.toFixed(2)}`); // R$254.92
