/**
 * File:       app/layout.tsx
 * Owner:      All Members
 * Purpose:    Root layout for the entire site. Renders 
 *             the Nav component at the top of every page.
 */

import React from "react";
import Nav from "@/components/Nav";
import "./globals.css";

 export default function RootLayout(
  {children,}: Readonly<{children: React.ReactNode;}>
){

	return (
    <html lang="en">
      <body>
        <Nav />
        {children}
      </body>
    </html>
	);

}




