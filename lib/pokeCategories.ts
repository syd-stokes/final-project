import type { Pokemon } from "@/types/pokemon";

const API_URL = "https://pokeapi.co/api/v2/";

export function formatName(name: string): string {
    if (name === "hp") return "HP";

    return name
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// type for storing different features of Pokemon and their endpoints
export type PokeField = {
    name: string;
    url: string;
};

// type for fetching Pokemon by specific feature
// example: if name: limber for ability, pokemon == an array of all Pokemon with the limber ability
export type PokeGroup = {
    name: string;
    pokemon: Pokemon[];
};


// type for outlining categories by name/URL arg, label to be rendered in nav bar, and list of current featured items
export type Category = {
    name: string;
    label: string;
    featuredCtgs: string[];
}

// sample categories to filter featured Pokemon by (can add more and expand!)
export const categoryList: Category[] = [
    {
        name: "ability",
        label: "Ability",
        featuredCtgs: ["sturdy", "synchronize", "levitate"]
    },

    {
        name: "pokemon-habitat",
        label: "Habitat",
        featuredCtgs: ["grassland", "forest", "cave"]
    },

    {
        name: "pokemon-shape",
        label: "Shape",
        featuredCtgs: ["quadruped", "wings", "legs"]
    },

    {
        name: "pokemon-color",
        label: "Color",
        featuredCtgs: ["red", "blue", "black"]
    }

];

// fetches the options for each category
export async function fetchFeaturedCategories(category: Category) {
    const results = await Promise.all(
        category.featuredCtgs.map(async (n) => fetchOption(category.name, n))
    );
    return results
}

// new function: grabs random indices from JSON response to randomize featured Pokemon
// uses optimized Fisher Yates (https://stackoverflow.com/questions/2450954/how-to-randomize-shuffle-a-javascript-array)
function randomize(data, n) {
    const dataCopy = [...data];

    for (let i = 0; i < dataCopy.length; i++) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = dataCopy[i];
        dataCopy[i] = dataCopy[j];
        dataCopy[j] = temp;
    }

    return dataCopy.slice(0, n);
}


async function fetchOption(categoryName: string, option: string): Promise<PokeGroup> {
    const res = await fetch(`${API_URL}/${categoryName}/${option}`)
    // error checking in case fetch fails
    if (!res.ok) {
        throw new Error(`Could not fetch ${categoryName}/${option}: ${res.status}`);
    }
    const data = await res.json();

    // updating this line to accommodate both pokemon and pokemon_species structures returned in the JSON
    let matchedPokemon: PokeField[] = [];

    if (data.pokemon_species) {
        matchedPokemon = data.pokemon_species;
    } else if (data.pokemon) {
        matchedPokemon = data.pokemon.map(
            (poke: {pokemon: PokeField}) => poke.pokemon);
    }

    // fetching details for random four matchedPokemon and redirecting to relevant detail pages
    const pokemon: Pokemon[] = await Promise.all(
        randomize(matchedPokemon, 5).map(async (poke) => {
            const pokeDetail = await fetch(`${API_URL}/pokemon/${poke.name}`);
            // error checking in case Detail URL link fails
            if (!res.ok) {
                throw new Error(`Could not fetch ${categoryName}/${option}: ${res.status}`);
            }

            return pokeDetail.json();
        })
    );

    return {name: option,
        pokemon: pokemon};

}