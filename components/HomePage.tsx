/**
 * ============================================================================
 * File:        components/HomePage.tsx
 * Created By:  Yawavi Nougloze
 * Component:   HomePage
 * Purpose:     Homepage/landing page for the Pokemon Guide.
 *              Features a blurb about the guide, Pokemon by pre-selected categories, and detail cards.
 *
 * External API: https://pokeapi.co/api/v2
 * Dependencies: react, styled-components (CSS-in-JS, per project rules)
 *
 * Why "use client":  
 *   Slide 3 in Lecture 13 (10/27) gives us that: "the `use client` 
 *   directive must also be added when a React Hook is used in a component."
 *   So, we need it here to use styled-components.
 * ============================================================================
 */

"use client";

import { useState, useEffect, Fragment } from "react";
import Link from "next/link";
import styled from "styled-components";
import { Press_Start_2P } from "next/font/google";
import { categoryList, fetchFeaturedCategories, type Category, type PokeGroup} from '@/lib/pokeCategories';

const font = Press_Start_2P({
    weight: "400",
    subsets: ["latin"]
});

const pixelFont = font.style.fontFamily;

// using formatName developed for DetailPage to display Pokemon names
function formatName(name: string): string {
    if (name === "hp")
        return "HP";
    return name
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// sets background color for page and margin and padding for main below nav

const StyledMain = styled.main`
    min-height: 100vh;
    margin: 0 auto;
    padding: 2rem;
    background-color: #d2e8ee;
    box-sizing: border-box;
    font-family: "Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif;
`;


const StyledTopBar = styled.div`
  height: 40px;
  background: #ab3428;
  border-bottom: 4px solid #73231c;
`;

// a mini "hero" section to hold the category buttons and welcome messae
const StyledHero = styled.section`
    text-align: center;
    margin: 0 100px 32px; //consolidated margin rules into one
    background: #fff;
    border: 2px solid #ab3428;
    border-radius: 16px;
    overflow: hidden; // for top bar to cut off at edges
`;

// moved padding to inner wrapper so top bar would fit snug against top of hero section
const StyledHeroWrap = styled.div`
    padding: 24px 16px;
`


const StyledPokeGrid = styled.div`
    display: grid;
`

const StyledList = styled.ul`
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); // changed from repeat(5, 200px) to allow cards to wrap instead of introducing scroll bar
    gap: 16px;
    justify-content: center;
`

const StyledCategoryList = styled.ul`
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 16px;
    justify-content: center;
`

// CATEGORY STYLING BELOW
const StyledCategoryCard = styled.div`
    border: 1px solid #2d728f;
    border-radius: 10px;
    padding: 16px;
    min-height: 100px;
    width: 100%;
    box-sizing: border-box;
    max-width: 1100px;
    margin: 1rem auto;
    background-color: #f2fdff;
`

const StyledCategoryBar = styled.ul`
    list-style: none;
    padding: 0;
    margin: 16px 0 32px;
    display: flex;
    justify-content: center;
    gap: 12px;
`;

const StyledCategoryButton = styled.button<{ $pressed: boolean }>`
    
    padding: 8px 20px;
    font-family: ${pixelFont};
    border: 2px solid #ab3428;
    border-radius: 16px;
    background: ${props => props.$pressed ? "#ab3428" : "white"};
    color: ${props => props.$pressed ? "white" : "#ab3428"};
    font-size: 1rem;
    cursor: pointer;

    &:hover {
        background: #ab3428;
        color: white;
    }
`;

const StyledPokeCard = styled(Link)`
    border: 1px solid lightblue;
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #fff;
    gap: 2px;
    width: 180px;
    height: 210px;
    text-decoration: none;
    text-transform: capitalize;
    color: #000000ff;
    justify-content: center;
    
    &:hover {
        background-color: #e6eef2;
        color: #ab3428;
    }
`;


// TEXT STYLING BELOW
const Title = styled.h2`
    font-family: ${pixelFont};
    text-align: center;
`;

const StyledDescription = styled.h5`
    font-size: calc(1px + 1vw);
    font-family: ${pixelFont};
    color: #2d728f;
    padding: 30px;
`;

const CategoryText = styled.h5`
    font-size: 15px;
    font-family: ${pixelFont};
    color: #2d728f;
    padding: 30px;
    margin: 0 auto;
    text-transform: capitalize;
`;

// big brick red loading text, matching the loading screen on the detail page:
const StyledLoadingText = styled.p`
    padding: 64px 0;
    font-family: ${pixelFont};
    font-size: 32px;
    color: #ab3428;
    text-align: center;
`;


export default function HomePage() {
    const [groups, setCategories] = useState<PokeGroup[]>([]);
    const [loading, setLoading] = useState(true);
    const [currCategory, setCurrCategory] = useState<string | null>(null);

    // function to fetch Pokemon according to the selected category in the nav sidebar
    // currently fetches 3 Pokemon per type or ability
    async function selectCategory(category: Category) {
        // set loading state to True while data is fetched
        setLoading(true);
        // set current category according to what is clicked on front-end
        setCurrCategory(category.label);

        try {
            // should try to fetch categories using lib function and set returned Pokemon to empty if fetching fails
            const results: PokeGroup[] = await fetchFeaturedCategories(category);

            // sets current groups of Pokemon according to fetched categories
            setCategories(results);

        } catch (error) {
            // if there's an error with the fetch, log it to console and set groups to empty (nothing returned)
            setCategories([]);
            console.error(error);
        } finally {
            setLoading(false);
        }


    }

    // sets the default filter to whichever category comes first in the list (Ability)
    useEffect(() => {
        selectCategory(categoryList[0]);
    }, []);

    return (
        <>
            <StyledMain>

                <StyledHero>
                    <StyledTopBar/>
                    <StyledHeroWrap>
                    <Title>Welcome to the PokeGuide!</Title>
                    <StyledDescription>Start browsing Pokemon by category:</StyledDescription>
                    <StyledCategoryList>

                        { /*iterates through each listed category in lib/pokeCategories.ts and renders a button for each*/ }
                        {/*cat is short for category!*/}
                        {categoryList.map((cat) => (
                            <li key={cat.name}>
                                <StyledCategoryBar>
                                    {/*persist the color to know which category is currently selected*/}
                                <StyledCategoryButton $pressed={currCategory === cat.label}
                                    onClick={() => selectCategory(cat)}>{cat.label}</StyledCategoryButton>
                                </StyledCategoryBar>
                            </li>
                        ))}
                    </StyledCategoryList>

                    <StyledDescription>Click on a card to learn more about a Pokemon.</StyledDescription>
                    </StyledHeroWrap>
                </StyledHero>

                {/*shows loading message while Pokemon are being fetched*/}
                {loading ? (
                    <StyledLoadingText>Loading...</StyledLoadingText>) :
                    (

                    currCategory && (
                    <div>
                        {/*maps over each group/category of Pokemon to return 5 in each (see fetchOption and fetchFeaturedCategories)*/}
                            {groups.map((opt) => (
                                <Fragment key={opt.name}>
                                <StyledPokeGrid>

                                    <StyledCategoryCard key={opt.name}>
                                        <CategoryText>{opt.name}</CategoryText>

                                        <StyledList>
                                            {opt.pokemon.map((pokemon) => (

                                                <li key={pokemon.name}>
                                                    {/* link to the corresponding detail card */}
                                                    <StyledPokeCard href={`/pokemon?name=${pokemon.name}`}>
                                                        {/*kept getting an error that front_default couldn't be read, added a check to see if there was a sprites field before returning anything*/}
                                                        {pokemon.sprites?.front_default ?
                                                            (<img src={pokemon.sprites.front_default} alt={pokemon.name}/>) :
                                                            (<CategoryText>No image available</CategoryText>)}
                                                        <p>{formatName(pokemon.name)}</p>
                                                    </StyledPokeCard>
                                                </li>

                                            ))}
                                        </StyledList>
                                    </StyledCategoryCard>
                                </StyledPokeGrid>
                                </Fragment>
                            ))}

                    </div>))}
            {/*  might include a "More Info" section here */}
            </StyledMain>
        </>
    )

}