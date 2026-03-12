"use client";
import React, { useState } from "react";



export default function AToZ({ itemsState, setItemsState }) {
  
  

  function btnASC() {
    const sortedItems = [...itemsState].sort((a, b) =>
      a.item_name.localeCompare(b.item_name),
    );
    setItemsState(sortedItems);
   
  }

  return (
   <>
    <button onClick={btnASC}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-arrow-down-az-icon lucide-arrow-down-a-z hover:text-yellow-500"
      >
        <path d="m3 16 4 4 4-4" />
        <path d="M7 20V4" />
        <path d="M20 8h-5" />
        <path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10" />
        <path d="M15 14h5l-5 6h5" />
      </svg>
    </button>

    
   </>
  );
}
