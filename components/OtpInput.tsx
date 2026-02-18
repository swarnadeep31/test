"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "./ui/input";

const OTP_NUMBER = 5;

export default function Otp() {
  const [inputArr, setInputArr] = useState<string[]>(
    new Array(OTP_NUMBER).fill("")
  );

  const refArr = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    refArr.current[0]?.focus();
  }, []);

  const handleOnchange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;

    const newArr = [...inputArr];
    newArr[index] = value.slice(-1);
    setInputArr(newArr);

    // Move forward only if value exists and not last input
    if (value && index < OTP_NUMBER - 1) {
      refArr.current[index + 1]?.focus();
    }
  };

  const handleOnKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    // Move back only if current is empty
    if (e.key === "Backspace" && !inputArr[index] && index > 0) {
      refArr.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-xl font-semibold mb-4">Validate OTP</h1>

      <div className="flex items-center justify-center gap-2">
        {inputArr.map((input, index) => (
          <Input
            key={index}
            type="text"
            value={input}
            maxLength={1}
            ref={(el) => {
              refArr.current[index] = el;
            }}
            className="h-12 w-12 text-2xl text-center"
            onChange={(e) => handleOnchange(e.target.value, index)}
            onKeyDown={(e) => handleOnKeyDown(e, index)}
          />
        ))}
      </div>
    </div>
  );
}
