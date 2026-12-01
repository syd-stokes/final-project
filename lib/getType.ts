/**
 * ============================================================================
 * File:        lib/getType.ts
 * Purpose:
 *
 * Exports:
 * getTypeSSR(name)       - gets one type by name.
 *
 *
 * Used by: app/type/types/page.tsx (Pokemon Type information page)
 *
 *
 * External API: https://pokeapi.co/api/v2  (no key required)
 * Sources:      https://pokeapi.co/docs/v2#type
 * ============================================================================
 */

import type { PokemonType } from "@/types/pokemonType";

const API_URL = "https://pokeapi.co/api/v2";

async function fetchJson(url: string) {
    const res = await fetch(url, { cache: "no-store" });

    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`PokeAPI request failed (${res.status})`);
    return res.json();
}

export async function getTypeSSR(name: string): Promise<PokemonType | null> {

    const key = name.toLowerCase().trim();

    const pokeType = await fetchJson(`${API_URL}/type/${key}`);
    if (pokeType) return pokeType;

    return fetchJson(pokeType.type.url);
}