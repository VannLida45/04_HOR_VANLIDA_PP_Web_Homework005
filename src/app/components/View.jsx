
"use client"
import React, { useState } from "react";

export default function View({item, setItem,setShowPopUp}) {
 
 
  return <>
  <div>
      <button
        onClick={()=>{setItem((prev)=>prev=item), setShowPopUp(true)}}
        className="btn p-2  rounded-lg text-[13px] font-medium border border-gray-600 bg-blue-950 w-15 h-8 text-center flex justify-center items-center"
      >
        View
      </button>
          
    </div>
  </>
    
  
}
