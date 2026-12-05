/**
 * ============================================================================
 * File:        components/TypePage.tsx
 * Created By:  Maria Gonzalez
 * Component:   TypePage
 * Purpose:     Displays all 18 types so that users can easily select a type if they
 *              are looking for one to get more information on in specific.
 *
 * External API: https://pokeapi.co/api/v2  (no key required, CORS-enabled)
 * Dependencies: react, styled-components (CSS-in-JS, per project rules),
 *               next/font (Press Start 2P pixel font from Google Fonts)
 *
 * ============================================================================
 */

import styled from "styled-components";
import { Press_Start_2P } from "next/font/google";
import type { PokemonType, PokemonMove } from "@/types/pokemonType";
import Link from "next/link";
import {notFound} from "next/navigation";
import {getMoveSSR} from "@/lib/getType";
import {getPokemonSSR} from "@/lib/getPokemon";

//constant fonts and colors used throughout entire webpage across components
const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"] });
const PIXEL = pixelFont.style.fontFamily;

const BRICK_RED = "#ab3428";
const DARK_BRICK_RED = "#73231c";

//blue background of page
const BackgroundColor = styled.main`
    min-height: 100vh;
    background: #cbedef;
    padding: 35px 16px;
`;

//white box where content is stored
const ContentWrapper = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  background: #ffffff;
  border: 4px solid ${BRICK_RED};
  border-radius: 16px;
  box-shadow: 0 8px 0 ${DARK_BRICK_RED};
  overflow: hidden;
`;


const StyledTopBar = styled.div`
  height: 40px;
  background: ${BRICK_RED};
  border-bottom: 4px solid ${DARK_BRICK_RED};
`;

//content within white box
const MainContent = styled.div`
  padding: 24px 28px 32px;
  font-family: system-ui, "Segoe UI", sans-serif;
`;

//styled h1 header
const StyledParagraph = styled.p`
    margin-bottom: 10px;
    width: 100%;
    line-height: 1.5;
    color: #444444;
    font-size: 14px;
`;

//styled text with move generation
const StyledGen = styled.p`
    margin-top: 5px;
    width: 100%;
    line-height: 1.5;
    color: ${DARK_BRICK_RED};
    font-size: 8px;
`;

//styled type h1 header
const StyledType = styled.h1`
  margin: 0 0 8px;
  font-family: ${PIXEL};
  font-size: 24px;
    text-align: center;
`;

//styled section h2 header
const StyledSection = styled.h2`
  margin: 28px 0 14px;
  padding-bottom: 8px;
  font-family: ${PIXEL};
  font-size: 14px;
  color: ${BRICK_RED};
  border-bottom: 3px solid ${BRICK_RED};
`;

//styled section h2 header for strengths and weaknesses
const StyledSubSection = styled.h2`
  margin: 16px 0 14px;
  font-family: ${PIXEL};
  font-size: 14px;
`;


const StyledNavRow = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  max-width: 1000px;
  margin: 0 auto 16px;
`;

const StyledNavLink = styled(Link)`
  display: inline-block;
  padding: 6px 12px;
  font-family: ${PIXEL};
  font-size: 9px;
  color: ${BRICK_RED};
  background: #ffffff;
  border: 2px solid ${BRICK_RED};
  border-radius: 6px;
  text-decoration: none;
  cursor: pointer;
  
  &:hover {
    color: #ffffff;
    background: ${BRICK_RED};
  }
`;

//column to separate strenths and weaknesses
const StyledColumn = styled.li`
  display: flex;
  flex-wrap: nowrap;
  gap: 70px;
  max-width: 900px;
  margin: 0 auto 10px;
`;

//list of all pokemon moves
const StyledMoveList = styled.li`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  max-width: 900px;
  margin: 0 auto 10px;
`;

//constraining a single move, making sure that there are 6 moves per row
const StyledSingleMove = styled.span`
  padding: 8px 10px;
  font-family: ${PIXEL};
  font-size: 10px;
  background: #ffffff;
    flex: 0 0 15%;
    line-height: 16px;
    border-left: 1px solid ${BRICK_RED};
`;

//list of all pokemon of this type
const StyledPokemonList = styled.li`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  max-width: 900px;
  margin: 0 auto 10px;
`;

//constraining a single pokemon, making sure that there are 6 pokemon per row
const StyledSinglePokemon = styled.span`
  padding: 8px 10px;
  font-family: ${PIXEL};
  font-size: 10px;
  background: #ffffff;
    flex: 0 0 15%;
    color: black;
    line-height: 16px;
`;

//making each pokemon link to its detail page
const StyledPokemon = styled(Link)`
    color: black;
    text-decoration: none;
    line-height: 16px;
    &:hover {
        color: ${BRICK_RED};
    }
`;

//list of types
const StyledTypeList = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  max-width: 450px;
  margin: 0 auto 16px;
`;

//making each listed type a list to go to that specific type page
const StyledTypeLink = styled(Link)`
    padding: 8px 12px;
    font-family: ${PIXEL};
    font-size: 9px;
    text-transform: uppercase;
    color: ${BRICK_RED};
    background: #ffffff;
    border: 2px solid ${BRICK_RED};
    border-radius: 999px;
    text-decoration: none;
    flex: 0 0 25%;
    text-align: center;

    &:hover {
        color: #ffffff;
        background: ${BRICK_RED};
    }
`;

//helper function to make display names
function formatName(name: string): string {
    // split each at the hyphens, capitalize the new words, and join them with spaces:
    return name
        .split("-")
        .map((word) => {
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
}

//helper function to make linking to detailPage neater
function pokemonUrl(name: string): string {
    return `/pokemon?name=${encodeURIComponent(name)}`;
}

//helper function to make linking to typePage neater
function typeUrl(name: string): string {
    return `/type/types?name=${encodeURIComponent(name)}`;
}

//helper function to fetch the move generation from the move section of the pokeAPI
async function moveGen(name:string) {

    const move = await getMoveSSR(name).catch(() => null);
    if (!move) notFound();

    const gen = move.generation.name;

    return gen
        .split("-")
        .map((word, index, arr) => {
            if (index === arr.length - 1) { //split and make the roman numerals all capitalized
                return word.toUpperCase();
            }
            return "Gen"; //add "Gen" instead of "Generation" for spacing purposes
        })
        .join(" ");
}

//helper function to fetch the pokemon number to display with name, call from the pokemon section of the pokeAPI
async function getPokeId(name:string) {
    const pokemon = await getPokemonSSR(name).catch(() => null);
    if (!pokemon) notFound();

    const id = pokemon.id.toString();
    return Number(id)
}

type Type = {
    type: PokemonType;
}

export default function TypeInfo({type}: Type) {
    return(
        <BackgroundColor>
            <StyledNavRow>
                <StyledNavLink href="/">TO HOMEPAGE</StyledNavLink>
                <StyledNavLink href="/type">TO TYPES PAGE</StyledNavLink>
                <StyledNavLink href="/search">TO SEARCH PAGE</StyledNavLink>
            </StyledNavRow>

            <ContentWrapper>
                <StyledTopBar/>
                <MainContent>
                    <StyledType>{type.name.toUpperCase()}</StyledType>

                    {/*
                    in the Damage Relation section, it is mapping over each damage relation,
                    i.e half_damage_to, double_damage to, etc, and mapping over each and displaying
                    all types within that relation. it is split into strengths and weaknesses
                     */}
                    <StyledSection>Damage Relations</StyledSection>
                    <StyledColumn>
                    <div>
                    <StyledSubSection>Strengths</StyledSubSection>
                    <StyledParagraph>{formatName(type.name)} moves are super effective against:</StyledParagraph>
                        <StyledTypeList>
                            {type.damage_relations.double_damage_to.map((t) => (
                                <StyledTypeLink href={typeUrl(t.name)} key={t.name}>{t.name}</StyledTypeLink>
                            ))}
                        </StyledTypeList>
                    <StyledParagraph>These types are not very effective against {formatName(type.name)} Pokemon:</StyledParagraph>
                        <StyledTypeList>
                            {type.damage_relations.half_damage_from.map((t) => (
                                <StyledTypeLink href={typeUrl(t.name)} key={t.name}>{t.name}</StyledTypeLink>
                            ))}
                        </StyledTypeList>
                    <StyledParagraph>These types have no effect on {formatName(type.name)} Pokemon:</StyledParagraph>
                        <StyledTypeList>
                            {type.damage_relations.no_damage_from.map((t) => (
                                <StyledTypeLink href={typeUrl(t.name)} key={t.name}>{t.name}</StyledTypeLink>
                            ))}
                        </StyledTypeList>
                    </div>
                    <div>
                    <StyledSubSection>Weaknesses</StyledSubSection>
                    <StyledParagraph>These types are super effective on {formatName(type.name)} Pokemon:</StyledParagraph>
                        <StyledTypeList>
                            {type.damage_relations.double_damage_from.map((t) => (
                                <StyledTypeLink href={typeUrl(t.name)} key={t.name}>{t.name}</StyledTypeLink>
                            ))}
                        </StyledTypeList>
                    <StyledParagraph>{formatName(type.name)} moves are not very effective on these types:</StyledParagraph>
                        <StyledTypeList>
                            {type.damage_relations.half_damage_to.map((t) => (
                                <StyledTypeLink href={typeUrl(t.name)} key={t.name}>{t.name}</StyledTypeLink>
                            ))}
                        </StyledTypeList>
                    <StyledParagraph>{formatName(type.name)} moves have no effect on these types:</StyledParagraph>
                        <StyledTypeList>
                            {type.damage_relations.no_damage_to.map((t) => (
                                <StyledTypeLink href={typeUrl(t.name)} key={t.name}>{t.name}</StyledTypeLink>
                            ))}
                        </StyledTypeList>
                    </div>
                    </StyledColumn>

                    {/*
                    in the Pokemon of this Type section, it is mapping over all pokemon listed with
                    this type in the type API call, and then using the getPokeId function to then also list
                    the pokemon ID number. it is also linking the pokemon name to the pokemon detail page
                     */}

                    <StyledSection>Pokemon of this Type</StyledSection>
                    <StyledPokemonList>
                        {type.pokemon.map((p) => (
                            <StyledSinglePokemon key={p.pokemon.name}>
                                <StyledPokemon href={pokemonUrl(p.pokemon.name)}>{formatName(p.pokemon.name)}</StyledPokemon>
                                <StyledGen>#{getPokeId(p.pokemon.name)}</StyledGen>
                            </StyledSinglePokemon>
                        ))}
                    </StyledPokemonList>

                    {/*
                    in the Moves of this Type section, it is mapping over all moves listed with
                    this type in the type API call, and then using the moveGen function to then also list
                    the generation the move was introduced.
                     */}
                    <StyledSection>Moves of this Type</StyledSection>
                    <StyledMoveList>
                        {type.moves.map((m) => (
                            <StyledSingleMove key={m.name}>{formatName(m.name)}
                                <StyledGen>{moveGen(m.name)}</StyledGen>
                            </StyledSingleMove>
                        ))}
                    </StyledMoveList>
                </MainContent>
            </ContentWrapper>
        </BackgroundColor>
    )
}
