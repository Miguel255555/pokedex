const urlAPI = "https://pokeapi.co/api/v2/pokemon?limit=20";

const listarPokemons = document.getElementById("listar-pokemons");

async function carregarPokemons() {
    try {
        const resposta = await fetch(urlAPI);
        const dados = await resposta.json();

        console.log(dados);

        dados.results.forEach(async (pokemon) => {

            const nome = pokemon.name;

            const respostaPokemon = await fetch(pokemon.url);
            const dadosPokemon = await respostaPokemon.json();

            console.log(dadosPokemon);

            const imagem = dadosPokemon.sprites.other["official-artwork"].front_default;

            const pokemonDiv = document.createElement("div");
            const imagemPokemon = document.createElement("img");
            const nomePokemon = document.createElement("h5");

            pokemonDiv.setAttribute("class", "card text-dark bg-light mb-3 p-2 col-md-3");
            imagemPokemon.setAttribute("src", imagem);
            imagemPokemon.setAttribute("class", "card-img-top");
            nomePokemon.setAttribute("class", "text-center text-capitalize");

            nomePokemon.innerText = nome;

            pokemonDiv.appendChild(imagemPokemon);
            pokemonDiv.appendChild(nomePokemon);

            listarPokemons.appendChild(pokemonDiv);

        });

    } catch (error) {
        console.error("Erro ao carregar os pokémons:", error);
    }
}

carregarPokemons();

async function buscarPokemon() {
    const input = document.getElementById("txt-busca").value.toLowerCase();

    if (input === "") return;

    try {
        listarPokemons.innerHTML = "";

        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${input}`);
        const dados = await resposta.json();

        const imagem = dados.sprites.other["official-artwork"].front_default;

        const pokemonDiv = document.createElement("div");
        const imagemPokemon = document.createElement("img");
        const nomePokemon = document.createElement("h5");

        pokemonDiv.setAttribute("class", "card text-dark bg-light mb-3 p-2 col-md-3");
        imagemPokemon.setAttribute("src", imagem);
        imagemPokemon.setAttribute("class", "img-fluid mx-auto d-block p-3");
        imagemPokemon.style.height = "200px";
        imagemPokemon.style.objectFit = "contain";
        nomePokemon.setAttribute("class", "text-center text-capitalize");

        nomePokemon.innerText = dados.name;

        pokemonDiv.appendChild(imagemPokemon);
        pokemonDiv.appendChild(nomePokemon);

        listarPokemons.appendChild(pokemonDiv);

        document.getElementById("total-pokemon").innerText = "001";

    } catch (error) {
        alert("Pokémon não encontrado!");
    }
}