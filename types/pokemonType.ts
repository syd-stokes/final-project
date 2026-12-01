/**
 * ============================================================================
 * File:        types/pokemonType.ts
 * Purpose:     TypeScript for type data from the API.
 *
 * External API: https://pokeapi.co/api/v2  (no key required, CORS-enabled)
 * ============================================================================
 */

export type PokemonType = {
    name: string;
    damage_relations: {
    no_damage_to: { name: string } [];
    half_damage_to: { name: string } [];
    double_damage_to: { name: string } [];
    no_damage_from: { name: string } [];
    half_damage_from: { name: string } [];
    double_damage_from: { name: string } [];
    }
    pokemon: { pokemon: { name: string } }[];
    moves: { name: string }[];
}