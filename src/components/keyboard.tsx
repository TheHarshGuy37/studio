"use client";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const keyRows = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M"],
];

const Key = ({
  char,
  isActive,
  isSpacebar = false,
}: {
  char: string;
  isActive: boolean;
  isSpacebar?: boolean;
}) => (
  <div
    className={cn(
      "h-12 flex items-center justify-center rounded-md border-b-4 font-mono font-bold text-lg transition-all duration-75",
      isSpacebar ? "w-1/2" : "w-12",
      isActive
        ? "bg-primary text-primary-foreground border-primary/80 transform translate-y-0.5"
        : "bg-card border-card-foreground/20 text-foreground"
    )}
  >
    {char}
  </div>
);

export function Keyboard({ lastKeyPressed }: { lastKeyPressed: string | null }) {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  useEffect(() => {
    if (lastKeyPressed) {
      const key = lastKeyPressed === " " ? "SPACE" : lastKeyPressed.toUpperCase();
      setActiveKey(key);
      const timer = setTimeout(() => setActiveKey(null), 100);
      return () => clearTimeout(timer);
    }
  }, [lastKeyPressed]);

  return (
    <div className="w-full flex flex-col items-center gap-2">
      {keyRows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-2">
          {row.map((char) => (
            <Key key={char} char={char} isActive={activeKey === char} />
          ))}
        </div>
      ))}
      <div className="flex w-full justify-center gap-2">
        <Key char="SPACE" isActive={activeKey === "SPACE"} isSpacebar />
      </div>
    </div>
  );
}
