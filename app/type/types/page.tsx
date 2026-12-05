/**
 * ============================================================================
 * File:        app/type/types/page.tsx
 * Created By:  Maria Gonzalez
 *
 * Route:       /type/types?name={typeName}
 * Example:     /type/types?name=water
 *
 * Purpose:     - Read the type name from the URL query string (searchParams).
 *              - Fetch that type from PokeAPI using getTypeSSR in lib/getType.ts.
 *              - Show the 404 page if the name is missing or not a real type.
 *                (source: https://nextjs.org/docs/app/api-reference/functions/not-found)
 *
 * Teammates:   link to a Pokemon type page with /type/types?name={typeName}
 * ============================================================================
 */

import {getTypeSSR} from "@/lib/getType";
import TypePage from "@/components/TypePage";
import {notFound} from "next/navigation";
export const instant = false; //to deal with uncached data

//props for type content
type Props = {
    searchParams: Promise<{ name?: string }>;
};

//reads URL, fetches data and passes to the specific type page
export default async function TypeContent({ searchParams }: Props) {

    //get type from query string
    const { name } = await searchParams;
    if (!name) notFound();

    //fetch type data
    const type = await getTypeSSR(name).catch(() => null);
    if (!type) notFound();

    // return TypePage component with the desired type
    return <TypePage type={type}/>
}