"use client"; // client component

import dynamic from "next/dynamic";

// Dynamically import Squares for client-side rendering
const Squares = dynamic(() => import("./Squares"), { ssr: false });

export default function SquaresClient(props: any) {
  return <Squares {...props} />;
}
