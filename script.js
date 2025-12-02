//Globale Variablen
const pokemonBilderQuelle = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";

const pokemons = [
    { name: "Pikachu", type: "Elektro", image: `${pokemonBilderQuelle}25.png` },
    { name: "Glumanda", type: "Feuer", image: `${pokemonBilderQuelle}4.png` },
    { name: "Schiggy", type: "Wasser", image: `${pokemonBilderQuelle}7.png` },
    { name: "Bisasam", type: "Pflanze", image: `${pokemonBilderQuelle}1.png` },
    { name: "Evoli", type: "Normal", image: `${pokemonBilderQuelle}133.png` },

    { name: "Raupy", type: "Käfer", image: `${pokemonBilderQuelle}10.png` },
    { name: "Piepi", type: "Fee", image: `${pokemonBilderQuelle}35.png` },
    { name: "Enton", type: "Wasser", image: `${pokemonBilderQuelle}54.png` },
    { name: "Quapsel", type: "Wasser", image: `${pokemonBilderQuelle}60.png` },
    { name: "Magneton", type: "Elektro", image: `${pokemonBilderQuelle}82.png` }
];
//HTML-Elemente
let element = document.createElement("div");
element.id = "title-section"
element.classList.add("container")
document.body.appendChild(element);

let element2 = document.createElement("h1");
element2.id = "title"
element2.textContent = "Mein Pokédex"
element.appendChild(element2);

let element3 = document.createElement("div");
element3.id = "pokemon-cards"
element3.classList.add("container")
document.body.appendChild(element3);

for (const pokemon of pokemons) {

    const card = document.createElement("div");
    card.classList.add("pokemon-card");

    const nameElem = document.createElement("h2");
    nameElem.textContent = pokemon.name;

    const typeElem = document.createElement("p");
    typeElem.textContent = "Typ: " + pokemon.type;

    if (pokemon.type === "Feuer") {
        typeElem.style.color = "red";
    } else if (pokemon.type === "Wasser") {
        typeElem.style.color = "blue";
    } else if (pokemon.type === "Pflanze") {
        typeElem.style.color = "green";
    } else if (pokemon.type === "Elektro") {
        typeElem.style.color = "yellow";
    }

    const imageElem = document.createElement("img");
    imageElem.src = pokemon.image;
    imageElem.alt = pokemon.name;

    card.appendChild(nameElem);
    card.appendChild(typeElem);
    card.appendChild(imageElem);

    card.addEventListener("click", function(){
        console.log("Das Pokemon "+pokemon.name+" wurde angeklickt");
    });

    document.getElementById("pokemon-cards").appendChild(card);
}


//Funktionen
//Event-Listeners
