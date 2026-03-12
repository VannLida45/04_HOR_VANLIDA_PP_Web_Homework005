"use client"

import React from "react";

export default function Feature({itemsState, setItemsState, originalItem}) {
  function back(){
    
    setItemsState(originalItem);
  }
  return (
    
      <button onClick={back} className="bg-white rounded-lg px-2 text-black text-[13px]">
        Back
      </button>
      
    
  );
}
