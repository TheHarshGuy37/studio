"use client";

import { cn } from "@/lib/utils";

const Character = ({ char, state }: { char: string; state: "correct" | "incorrect" | "pending" | "cursor" }) => {
  return (
    <span
      className={cn(
        "font-mono text-2xl md:text-3xl relative transition-colors duration-200",
        {
          "text-primary": state === "correct",
          "text-destructive": state === "incorrect",
          "text-muted-foreground/50": state === "pending",
          "text-foreground": state === "cursor",
        }
      )}
    >
      {state === "cursor" && (
        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent animate-pulse" />
      )}
      {state === 'incorrect' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-destructive/50" />}
      {char}
    </span>
  );
};

export function WordDisplay({ phrase, typed }: { phrase: string; typed: string }) {
  return (
    <div className="bg-card p-6 rounded-lg border-2 border-input mb-8 text-left tracking-wider leading-relaxed">
      {phrase.split("").map((char, index) => {
        let state: "correct" | "incorrect" | "pending" | "cursor" = "pending";
        if (index < typed.length) {
          state = typed[index] === char ? "correct" : "incorrect";
        } else if (index === typed.length) {
          state = "cursor";
        }

        return <Character key={index} char={char} state={state} />;
      })}
    </div>
  );
}
