// 1. Estes são os dados brutos recebidos de uma 'API' de músicas.
// Note que estão no formato JSON (JavaScript Object Notation).
const dadosRecebidosJSON = `[
    { "id": 1, "titulo": "Blinding Lights", "artista": "The Weeknd", "genero": "Pop" },
    { "id": 2, "titulo": "Smells Like Teen Spirit", "artista": "Nirvana", "genero": "Rock" },
    { "id": 3, "titulo": "Levitating", "artista": "Dua Lipa", "genero": "Pop" } 
]`;

// A partir daqui, siga o passo a passo da atividade!

//ETAPA 1 - PREPARANDO OS DADOS


const minhaPlaylist = JSON.parse(dadosRecebidosJSON); //parse serve pra converter algo pra outra coisa, nesse caso de JSON para JS
console.log("--- ETAPA 1: Playlist Original ---")
console.log(minhaPlaylist)

//ETAPA 2 - ADICIONANDO MUSICAS(spread operator)

const playlistAtualizada = [
    ...minhaPlaylist,
    {id: 4, titulo: "Oceano", artista: "Djavan", genero: "MPB"},
]

console.log("--- ETAPA 2: Playlist Atualizada ---")
console.log(playlistAtualizada)


//ETAPA 3 - EXTRAINDO DADOS(destructuring)

const { titulo, artista} = playlistAtualizada[0]
console.log("--- ETAPA 3: EXTRAINDO DADOS ---")
console.log(`Tocando agora: ${titulo} do artista ${artista}`)

//ETAPA 4 - MUDANDO DADOS ESPECÍFICOS(spread em objetos)

const musicaRemix ={
    ...playlistAtualizada[1],
    genero: "Eletrônica", //sobrescreve ou atualiza a propriedade existente
    versao: "Remix",  //cria uma nova propriedade
};

console.log("--- Etapa 4: Remixando uma Música ---")
console.log(musicaRemix)

//ETAPA 5 - LISTAR E FILTRAR

//5.1 ( função que lista todas as músicas)

function listarMusicas(lista){
    console.log("\n --- ETAPA 5: LISTANDO TODAS AS MÚSICAS ---")
    lista.forEach((musica)=> {
        console.log(`Música: ${musica.titulo} - Artista: ${musica.artista}`)
    });
}

//5.2 (função que filtra por genero)

function filtrarPorGenero(lista, generoBuscado){
    return lista.filter((musica) => musica.genero === generoBuscado);
}


//5.3 (executando as funções)
listarMusicas(playlistAtualizada)  //executando função de 5.1
console.log("\n --- LISTANDO TODAS AS MUSICAS POP ---")
const MusicasPop = filtrarPorGenero(playlistAtualizada, "Pop"); // executando a função de 5.2
console.log(MusicasPop)
