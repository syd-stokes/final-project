/**
 * ============================================================================
 * File:        components/Nav.tsx
 * Created By:  Yawavi Nougloze (moved into its own component by Sydney Stokes)
 * Component:   Nav
 * Purpose:     Site-wide navigation bar with links to the Home, Search, and
 *              Types pages. Rendered once in app/layout.tsx so it appears at
 *              the top of every page (Slide 2, Lecture 12).
 *
 * Dependencies: styled-components (CSS-in-JS, per project rules), next/link,
 *               next/font (Press Start 2P pixel font from Google Fonts)
 *
 * Why "use client":
 *   Slide 3 in Lecture 13 (10/27) gives us that: "the `use client` 
 *   directive must also be added when a React Hook is used in a component."
 *   So, we need it here to use styled-components.
 * ============================================================================
 */

"use client";

import Link from "next/link";
import styled from "styled-components";
import { Press_Start_2P } from "next/font/google";

// blocky pixel font to match the rest of the site:
const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"] });
const PIXEL = pixelFont.style.fontFamily;

// brick red bar across the top of every page:
const StyledNav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background-color: #ab3428;
  color: #ffffff;
`;

// site name on the left; also links back to the homepage:
const StyledSiteName = styled(Link)`
  font-family: ${PIXEL};
  font-size: 18px;
  color: #ffffff;
  text-decoration: none;
`;

// row of page links on the right:
const StyledNavLinks = styled.div`
  display: flex;
  gap: 20px;
  font-family: ${PIXEL};
  font-size: 12px;
  align-items: center;
`;

// a single page link:
const StyledNavLink = styled(Link)`
  color: #ffffff;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

// thin vertical line between the nav links (decoration only):
const StyledDivider = styled.span`
  width: 1px;
  height: 20px;
  background: #ffffff;
`;


export default function Nav() {
  return (
    <StyledNav>
      <StyledSiteName href="/">PokeGuide</StyledSiteName>
      <StyledNavLinks>
        <StyledNavLink href="/">Home</StyledNavLink>
        <StyledDivider/>
        <StyledNavLink href="/search">Search</StyledNavLink>
        <StyledDivider/>
        <StyledNavLink href="/type">Pokemon Types</StyledNavLink>
      </StyledNavLinks>
    </StyledNav>
  );
}