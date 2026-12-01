/**
 * ============================================================================
 * File:        components/TypePage.tsx
 * Created By:  Maria Gonzalez
 * Component:   TypePage
 * Purpose:     Displays all 18 types so that users can easily select a type if they
 *              are looking for one to get more information on in specific.
 *
 * External API: https://pokeapi.co/api/v2  (no key required, CORS-enabled)
 * Dependencies:
 *
 * Styling/Design Inspiration:
 * ============================================================================
 */
"use client";

import styled from "styled-components";
import { Press_Start_2P } from "next/font/google";
import type { PokemonType } from "@/types/pokemonType";
import Link from "next/link";

const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"] });
const PIXEL = pixelFont.style.fontFamily;

const BRICK_RED = "#ab3428";
const DARK_BRICK_RED = "#73231c";

const StyledPage = styled.main`
    min-height: 100vh;
    background: #cbedef;
    padding: 35px 16px;
`;

const StyledWrapper = styled.div`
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

const StyledContent = styled.div`
  padding: 24px 28px 32px;
  font-family: system-ui, "Segoe UI", sans-serif;
`;


const StyledParagraph = styled.p`
    margin-bottom: 10px;
    width: 100%;
    line-height: 1.5;
    color: #444444;
    font-size: 14px;
`;

const StyledGen = styled.p`
    margin-left: 10px;
    margin-top: 5px;
    width: 100%;
    line-height: 1.5;
    color: ${DARK_BRICK_RED};
    font-size: 8px;
`;

const StyledType = styled.h1`
  margin: 0 0 8px;
  font-family: ${PIXEL};
  font-size: 24px;
    text-align: center;
`;

const StyledSection = styled.h2`
  margin: 28px 0 14px;
  padding-bottom: 8px;
  font-family: ${PIXEL};
  font-size: 14px;
  color: ${BRICK_RED};
  border-bottom: 3px solid ${BRICK_RED};
`;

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

const StyledColumn = styled.li`
  display: flex;
  flex-wrap: nowrap;
  gap: 70px;
  max-width: 900px;
  margin: 0 auto 10px;
`;

const StyledMoveList = styled.li`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  max-width: 900px;
  margin: 0 auto 10px;
`;

const StyledSingleMove = styled.span`
  padding: 8px 10px;
  font-family: ${PIXEL};
  font-size: 10px;
  background: #ffffff;
    flex: 0 0 15%;
    line-height: 16px;
    border-left: 1px solid ${BRICK_RED};
`;

const StyledPokemonList = styled.li`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  max-width: 900px;
  margin: 0 auto 10px;
`;

const StyledSinglePokemon = styled.span`
  padding: 8px 10px;
  font-family: ${PIXEL};
  font-size: 10px;
  background: #ffffff;
    flex: 0 0 15%;
    color: black;
    line-height: 16px;
`;

const StyledPokemon = styled(Link)`
    color: black;
    text-decoration: none;
    line-height: 16px;
    &:hover {
        color: ${BRICK_RED};
    }
`;

const StyledTypeList = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  max-width: 450px;
  margin: 0 auto 16px;
`;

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

//const API_URL = "https://pokeapi.co/api/v2";

function formatName(name: string): string {
    return name
        .split("-")
        .map((word) => {
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
}

function pokemonUrl(name: string): string {
    return `/pokemon?name=${encodeURIComponent(name)}`;
}

function typeUrl(name: string): string {
    return `/type/types?name=${encodeURIComponent(name)}`;
}


type Type = {
    type: PokemonType;
}

// type MoveInfo = {
//     name: string;
//     generation: string;
// }

export default function TypeInfo({type}: Type) {
    return(
        <StyledPage>
            <StyledNavRow>
                <StyledNavLink href="/">TO HOMEPAGE</StyledNavLink>
                <StyledNavLink href="/type">TO TYPES PAGE</StyledNavLink>
                <StyledNavLink href="/search">TO SEARCH PAGE</StyledNavLink>
            </StyledNavRow>

            <StyledWrapper>
                <StyledTopBar/>
                <StyledContent>
                    <StyledType>{type.name.toUpperCase()}</StyledType>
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
                    <StyledSection>Pokemon of this Type</StyledSection>
                    <StyledPokemonList>
                        {type.pokemon.map((p) => (
                            <StyledSinglePokemon key={p.pokemon.name}>
                                <StyledPokemon href={pokemonUrl(p.pokemon.name)}>{formatName(p.pokemon.name)}</StyledPokemon>
                                <StyledGen>id | Types</StyledGen>
                            </StyledSinglePokemon>
                        ))}
                    </StyledPokemonList>
                    <StyledSection>Moves of this Type</StyledSection>
                    <StyledMoveList>
                        {type.moves.map((t) => (
                            <StyledSingleMove key={t.name}>
                                {formatName(t.name)}
                                <StyledGen>generation</StyledGen>
                            </StyledSingleMove>
                        ))}
                    </StyledMoveList>
                </StyledContent>
            </StyledWrapper>
        </StyledPage>
    )
}
