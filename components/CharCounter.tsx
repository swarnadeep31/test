"use client"
import { useState } from "react"

export default function CharCounter() {

  const [text,setText] = useState("")

  
  return (
    <div className="p-4 border-2 grid justify-center items-center">
      <div>
        text area
      </div>
      <textarea
      value={text}
      onChange={(e)=>{
        const value = e.target.value
        setText(value.slice(0,200))
        
      }}
      className="border-2 p-4"
      placeholder="type here...."
      />
      <p>Charcter count: {text.length}</p>
      {
        200 - text.length <= 20 && (
          <p className="text-red-500">
            warning: omly {200 - text.length} Charcter remaing!
          </p>
        )
      }
    </div>
  )
}


