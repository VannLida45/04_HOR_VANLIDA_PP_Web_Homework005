"use client";
import React, { useState } from "react";

export default function Bookmark({ item }) {
  
  const [isActive, setActive] = useState(false);
  

  

  return (
    <div>
      <button
        onClick={() => {
          setActive(!isActive) ;
        }}
      >
        <svg
          id="icon"
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill={`${isActive ? "yellow" : ""}`}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-bookmark-icon lucide-bookmark "
        >
          <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        </svg>
      </button>
    </div>
  );
}
