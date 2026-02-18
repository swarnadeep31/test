"use client";
import { useState } from "react";
import { Button } from "./ui/button";

export default function Counter() {
  const [count, setCount] = useState(0);


  function addNumber () {
    setCount(prev => prev + 1)
  } 

  function decressNumber () {
    setCount(prev => prev - 1)
  }
  function resetNumber () {
    setCount(0)
  }

  return (
    <div className="grid items-center justify-center gap-2">
      <Button className="cursor-pointer" onClick={addNumber}>+</Button>
      <div>Count value {count}</div>
      <Button className="cursor-pointer disabled:opacity-50" onClick={decressNumber} disabled={count === 0}>-</Button>
      <Button className="cursor-pointer" onClick={resetNumber}>Reset the number</Button>
    </div>
  );
}
