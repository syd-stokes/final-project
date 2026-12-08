/**
 * ============================================================================
 * File:        lib/getType.ts
 * Created By:  Maria Gonzalez
 * Purpose:     Shared data-fetching functions for Pokemon types and moves.
 *
 * Exports:
 *   getTypeSSR(name)  - gets one Pokemon type by name (e.g. "fire").
 *                       Returns null if the type is not found.
 *   getMoveSSR(name)  - gets one Pokemon move by name (e.g. "thunderbolt").
 *                       Returns null if the move is not found.
 *
 * Used by:     app/type/types/page.tsx (Pokemon type information page)
 *              components/TypePage.tsx (Pokemon type component)
 *
 * External API: https://pokeapi.co/api/v2  (no key required)
 * Sources:      https://pokeapi.co/docs/v2#types
 *               https://pokeapi.co/docs/v2#moves
 * ============================================================================
 */

import type { PokemonType, PokemonMove } from "@/types/pokemonType";

const API_URL = "https://pokeapi.co/api/v2";

// function structure comes from Lecture 13, slide 5, as well as the example repo
// (https://github.com/tazmanianDeviloper/csr-ssr-ssg-isr-app/blob/main/lib/getCharacters.ts)
// (but returns null on a 404 so we can try a fallback):
async function fetchJson(url: string) {
    const res = await fetch(url, { cache: "no-store" });

    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`PokeAPI request failed (${res.status})`);
    return res.json();
}

// function to get a pokemon type by name
export async function getTypeSSR(name: string): Promise<PokemonType | null> {
    const key = name.toLowerCase().trim();

    // fetch by name
    const pokeType = await fetchJson(`${API_URL}/type/${key}`);
    if (pokeType) return pokeType;

    //return the type
    return pokeType;
}

//function to get pokemon move by name
export async function getMoveSSR(name: string): Promise<PokemonMove> {
    const key = name.toLowerCase().trim();

    //fetch by name
    const pokeMove = await fetchJson(`${API_URL}/move/${key}`);
    if (pokeMove) return pokeMove;

    //return the move
    return pokeMove;
}