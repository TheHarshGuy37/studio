import { RetroType } from "@/components/retro-type";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center gap-8">
        <header className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold text-primary tracking-wider">
            RetroType
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Test your typing speed with a vintage twist.
          </p>
        </header>
        <RetroType />
      </div>
    </main>
  );
}
