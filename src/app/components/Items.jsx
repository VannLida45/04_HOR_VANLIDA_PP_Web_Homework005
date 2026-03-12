
"use client"
import React from "react";
import Bookmark from "./Bookmark";
import View from "./View";
import { useState } from "react";

export default function Items({items}) {
   const [item, setItem] = useState({});
    const [showPopUp, setShowPopUp] = useState(false);

  return <>

  {
  items.map((item,key) => (
    <div id="card" key={item.id} className="flex justify-between mt-4 items-center bg-[#272a32] p-2.5 rounded-lg border-[0.5px] border-gray-400">
      <div className="flex items-center gap-4">
        <img className="w-23 rounded-xl" src={item.image} alt="" />
        <div className="flex flex-col gap-2">
          <div className="flex gap-3 items-center">
            <p className="text-[15px] font-bold" id="itemName">${item.item_name}</p>
            <p id="itemPrice" className="text-[13px] font-thin text-gray-400">${item.item_price}</p>
            <Bookmark item={item}/>
          </div>
          <p id="itemDesc" className="text-[13px] text-gray-400">${item.item_description}</p>
        </div>
      </div>
      
        <View item={item} setShowPopUp={setShowPopUp} setItem={setItem}/>
      
    </div>
  )

   )
}  
{showPopUp && (
  <div id="detail" className=" flex items-center justify-center h-screen w-full fixed z-10 bg-black/70 top-0">
        <div className="w-100 pb-8 mr-90 bg-gray-900 p-3 rounded-xl">
            <div className="flex justify-between items-center">
                <p className="text-[15px] font-bold">Item Detail</p>
                <button onClick={()=>setShowPopUp(false)} className="text-[14px] text-gray-200 border-[0.5px] border-gray-200 py-1 px-1.5 rounded-lg">Close</button>

            </div>
            <div className="flex flex-col gap-1 mt-3">
                <p className="font-bold text-[15px]">ID: <span className="text-gray-400 font-thin">{item.id}</span></p>
                <p className="font-bold text-[15px]">Name: <span className="text-gray-400 font-thin">{item.item_name}</span></p>
                <p className="font-bold text-[15px]">Price: <span className="text-gray-400 font-thin">{item.item_price}</span></p>
                <p className="font-bold text-[15px]">Description: </p>
                <p className="text-gray-400 font-thin">{item.item_description}</p>
            </div>
        </div>
    </div>
)}
  </>

}

