console.log("js file loaded");

var count = 0;

const spinner = document.getElementById("spinner");
const loadMoreBtn = document.getElementById("loadMoreBtn");

async function loadPokemon(count)
{
    // SHOW SPINNER
    spinner.classList.remove("hidden");

    await delay(1000);

    let response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?offset=${count}&limit=10`
    );

    let jsonObj = await response.json();

    for (let pokemon of jsonObj.results)
    {
        let response2 = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${pokemon.name}`
        );

        let jsonObj2 = await response2.json();

        // STATS
        let hp = jsonObj2.stats[0].base_stat;
        let attack = jsonObj2.stats[1].base_stat;
        let defense = jsonObj2.stats[2].base_stat;

        // TYPES
        let types = jsonObj2.types
            .map(type => type.type.name)
            .join(", ");

        let card = `
        <div class="pokemon-card">

            <div class="image-container">

                <img 
                    src="${jsonObj2.sprites.other['official-artwork'].front_shiny}" 
                    class="card-img-top"
                >

                <div class="overlay">

                    <h3>${pokemon.name}</h3>

                    <p>HP: ${hp}</p>
                    <p>Attack: ${attack}</p>
                    <p>Defense: ${defense}</p>
                    <p>Type: ${types}</p>

                </div>

            </div>

        </div>
        `;

        document.getElementById("pkmnList").innerHTML += card;
    }

    // HIDE SPINNER
    spinner.classList.add("hidden");
}

// REMOVE / COMMENT OUT INFINITE SCROLL
/*
document.addEventListener("scroll", function () {

    let scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    let scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
    let clientHeight = document.documentElement.clientHeight || document.body.clientHeight;

	let scrollbuffer = 5;

    if (scrollTop + clientHeight + scrollbuffer >= scrollHeight) {
        count += 10;
        loadPokemon(count);
    }
});
*/

// LOAD MORE BUTTON
loadMoreBtn.addEventListener("click", function () {

    count += 10;

    loadPokemon(count);
});

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// INITIAL LOAD
loadPokemon(count);
