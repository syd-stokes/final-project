/**
 * ============================================================================
 * File:        app/pokemon/loading.tsx
 * Created By:  Sydney Stokes
 * Purpose:     Loading message for the /pokemon route. Next.js automatically
 *              wraps page.tsx in a <Suspense> boundary and shows this while
 *              the Pokemon data is being fetched. (source: https://nextjs.org/
 *              docs/app/api-reference/file-conventions/loading)
 * ============================================================================
 */

"use client";

import styled from "styled-components";
import { Press_Start_2P } from "next/font/google";

// blocky/pixelated font for headings and labels (meant to resemble
// old pokemon games) (sources: https://nextjs.org/docs/app/getting-started/fonts,
// https://fonts.google.com/specimen/Press+Start+2P):
const pixelFont = Press_Start_2P({ weight: "400", subsets: ["latin"] });
const PIXEL = pixelFont.style.fontFamily;
const BRICK_RED = "#ab3428";        // main brick red (agreed upon accent color for cohesive page styling throughout project)


// light blue background with the message centered on the screen:
const StyledLoadingPage = styled.main`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #cbedef;
`;

// big brick red loading text:
const StyledLoadingText = styled.p`
  font-family: ${PIXEL};
  font-size: 32px;
  color: ${BRICK_RED};
`;

export default function Loading() {
  return (
    <StyledLoadingPage>
      <StyledLoadingText>Loading Pokemon...</StyledLoadingText>
    </StyledLoadingPage>
  );
}