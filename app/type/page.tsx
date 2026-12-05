/**
 * File:       app/type/page.tsx
 * Created By: Maria Gonzalez
 * Purpose:    Route entry for /type. Displays all 18 types where you can
 *             then choose a type to get more information on.
 *
 * Test using: http://localhost:3000/type
 */

import TypeList from "@/components/TypeListPage";

export default async function PokemonTypeInfo({ }) {
    return <TypeList/>
}