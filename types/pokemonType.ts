/**
 * ============================================================================
 * File:        types/pokemonType.ts
 * Created By:  Maria Gonzalez
 * Purpose:     Shared TypeScript types for Pokemon type and move data.
 *
 * Used by:     lib/getType.ts, components/TypePage.tsx
 *
 * External API: https://pokeapi.co/api/v2  (no key required, CORS-enabled)
 * Sources:      https://pokeapi.co/docs/v2#types
 *               https://pokeapi.co/docs/v2#moves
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
        pokemon: { pokemon: { name: string; url: string } }[]; //list of pokemon of this type (url ends in the pokemon's id)
    moves: { name: string }[]; //list of moves of this type
}

export type PokemonMove = {
    name: string; //name of move
    generation: { name: string }; //generation of this move
}