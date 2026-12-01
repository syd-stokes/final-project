/**
 * ============================================================================
 * File:        components/TypeListPage.tsx
 * Created By:  Maria Gonzalez
 * Component:   TypeListPage
 * Purpose:     Displays information about each type in specific. Shows the weakness and
 *              strengths it has against other types, displays all pokemon of that
 *              type, and shows all the moves of that type.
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
  max-width: 900px;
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

const StyledHead = styled.h1`
  margin: 0 0 8px;
  font-family: ${PIXEL};
  font-size: 24px;
  padding: 5px 0px;
`;

const StyledParagraph = styled.p`
    margin: 0;
    width: 100%;
    line-height: 1.5;
    color: #444444;
`;

const StyledSection = styled.h2`
  margin: 28px 0 14px;
  padding-bottom: 8px;
  font-family: ${PIXEL};
  font-size: 14px;
  color: ${BRICK_RED};
  border-bottom: 3px solid ${BRICK_RED};
`;

const StyledNavRow = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  max-width: 900px;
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

const StyledTypeList = styled.nav`
  display: flex;
  flex-wrap: wrap;
    justify-content: center;
  gap: 12px;
  max-width: 800px;
  margin: 0 auto 16px;
`;

const StyledTypeLink = styled(Link)`
  display: inline-block;
  padding: 6px 12px;
  font-family: ${PIXEL};
  font-size: 12px;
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

export default function TypeList() {
    return(
        <StyledPage>
            <StyledNavRow>
                <StyledNavLink href="/">TO HOMEPAGE</StyledNavLink>
                <StyledNavLink href="/search">TO SEARCH PAGE</StyledNavLink>
            </StyledNavRow>

            <StyledWrapper>
                <StyledTopBar/>

                <StyledContent>
                    <StyledHead>Pokemon Types</StyledHead>
                    <StyledParagraph>All Pokemon and moves are assigned types. There are a total of 18 different types that these Pokemon or moves can have. Pokemon can have up to two types assigned to it, however moves can only have one corresponding type. Click on one of the types below to learn more about that Pokemon type!</StyledParagraph>

                    <StyledSection>Type List</StyledSection>
                    <StyledTypeList>
                        <StyledTypeLink href="/type/types?name=normal">NORMAL</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=fire">FIRE</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=water">WATER</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=electric">ELECTRIC</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=grass">GRASS</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=ice">ICE</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=fighting">FIGHTING</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=poison">POISON</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=ground">GROUND</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=flying">FLYING</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=psychic/">PSYCHIC</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=bug">BUG</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=rock">ROCK</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=ghost">GHOST</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=dragon">DRAGON</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=dark">DARK</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=steel">STEEL</StyledTypeLink>
                        <StyledTypeLink href="/type/types?name=fairy">FAIRY</StyledTypeLink>
                    </StyledTypeList>

                </StyledContent>
            </StyledWrapper>
        </StyledPage>
    )
}
