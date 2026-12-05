/**
 * ============================================================================
 * File:        lib/pokeCategories.ts
 * Created By:  Yawavi Nougloze
 * Updated By:  Sydney Stokes (fetchOption now uses getPokemonSSR from
 *              lib/getPokemon.ts so species names like "deoxys" load correctly)
 * Purpose:     Data & fetching logic for homepage's "browse by category" section.
 *              Defines categories (ability, habitat, shape, color) and fetches
 *              a random set of Pokemon for each featured option.
 *
 * Exports:
 *   categoryList                     - the categories and featured options
 *                                      shown as buttons on the homepage
 *   fetchFeaturedCategories(category) - fetches 5 random Pokemon for each
 *                                      featured option in a category
 *   formatName(name)                 - turns API names into display names
 *                                      (e.g. "lightning-rod" -> "Lightning Rod")
 *   PokeField, PokeGroup, Category   - shared types for the data above
 *
 * Used by:     components/HomePage.tsx
 *
 * External API: https://pokeapi.co/api/v2  (no key required)
 * Sources:      https://pokeapi.co/docs/v2#abilities
 *               https://pokeapi.co/docs/v2#pokemon-habitats
 *               https://pokeapi.co/docs/v2#pokemon-shapes
 *               https://pokeapi.co/docs/v2#pokemon-colors
 * ============================================================================
 */

import type { Pokemon } from "@/types/pokemon";
import { getPokemonSSR } from "@/lib/getPokemon";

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
function randomize<T>(data: T[], n: number): T[] {      // "Failed to type checl" error was fixed by adding <T> to the function signature (source: https://www.typescriptlang.org/docs/handbook/2/generics.html)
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

    // fetch details for 5 random matched Pokemon; getPokemonSSR (lib/getPokemon.ts)
    // falls back to a species' default form (e.g. "deoxys" -> "deoxys-normal")
    // and returns null instead of crashing if a Pokemon can't be found
    const results = await Promise.all(
        randomize(matchedPokemon, 5).map((poke) => getPokemonSSR(poke.name).catch(() => null))
    );

    // keep only the Pokemon that loaded successfully
    const pokemon = results.filter((p): p is Pokemon => p !== null);

    return { name: option, pokemon: pokemon };

}