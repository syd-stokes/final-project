/**
 * ============================================================================
 * File:        types/pokemonType.ts
 * Purpose:     TypeScript for type data from the API.
 *
 * External API: https://pokeapi.co/api/v2  (no key required, CORS-enabled)
 * ============================================================================
 */

export type PokemonType = {
    name: string; // type name
    damage_relations: { //each is a list of other types and its relation to the current type
    no_damage_to: { name: string } [];
    half_damage_to: { name: string } [];
    double_damage_to: { name: string } [];
    no_damage_from: { name: string } [];
    half_damage_from: { name: string } [];
    double_damage_from: { name: string } [];
    }
    pokemon: { pokemon: { name: string } }[]; //list of pokemon of this type
    moves: { name: string }[]; //list of moves of this type
}

export type PokemonMove = {
    name: string; //name of move
    generation: { name: string }; //generation of this move
}