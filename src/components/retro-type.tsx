"use client";
import { useTypingTest } from "@/hooks/use-typing-test";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WordDisplay } from "@/components/word-display";
import { Keyboard } from "@/components/keyboard";
import { ResultsHistory } from "@/components/results-history";
import { Clock, Target, Gauge, RotateCw, Play } from "lucide-react";

function StatsDisplay({ wpm, accuracy, timeLeft }: { wpm: number; accuracy: number; timeLeft: number }) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <div className="grid grid-cols-3 gap-4 text-center mb-8 p-4 bg-card-foreground/5 rounded-lg border">
      <div className="flex flex-col items-center justify-center">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Gauge className="h-4 w-4" />
          <span className="text-sm">WPM</span>
        </div>
        <p className="text-3xl font-bold text-primary">{wpm}</p>
      </div>
      <div className="flex flex-col items-center justify-center">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Target className="h-4 w-4" />
          <span className="text-sm">Accuracy</span>
        </div>
        <p className="text-3xl font-bold text-primary">{accuracy}%</p>
      </div>
      <div className="flex flex-col items-center justify-center">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span className="text-sm">Time</span>
        </div>
        <p className="text-3xl font-bold text-primary">{formatTime(timeLeft)}</p>
      </div>
    </div>
  );
}

export function RetroType() {
  const { status, phrase, typed, timeLeft, stats, lastKeyPressed, results, resetTest, clearResults, startGame } = useTypingTest();

  return (
    <div className="w-full max-w-4xl space-y-8">
      <Card className="shadow-lg border-2 border-primary/20">
        <CardContent className="p-6 md:p-8">
          {status === 'finished' ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold mb-2">Test Complete!</h2>
              <p className="text-muted-foreground mb-6">Here's your scorecard:</p>
              <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-8">
                 <div className="bg-card p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground">Words Per Minute</p>
                    <p className="text-4xl font-bold text-primary">{stats.wpm}</p>
                 </div>
                 <div className="bg-card p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground">Accuracy</p>
                    <p className="text-4xl font-bold text-primary">{stats.accuracy}%</p>
                 </div>
              </div>
              <Button onClick={resetTest} size="lg">
                <RotateCw className="mr-2 h-4 w-4" />
                Play Again
              </Button>
            </div>
          ) : (
             <>
              <StatsDisplay wpm={stats.wpm} accuracy={stats.accuracy} timeLeft={timeLeft} />
              <WordDisplay phrase={phrase} typed={typed} />
              {status === 'idle' && (
                <div className="mt-8 text-center">
                  <Button onClick={startGame} size="lg">
                    <Play className="mr-2 h-4 w-4" />
                    Start Test
                  </Button>
                </div>
              )}
             </>
          )}
        </CardContent>
        {status === 'running' && (
            <CardFooter className="p-6 md:p-8 bg-card-foreground/5 border-t justify-between items-center">
                <Keyboard lastKeyPressed={lastKeyPressed} />
                <Button onClick={resetTest} variant="outline">
                  <RotateCw className="mr-2 h-4 w-4" />
                  Restart
                </Button>
            </CardFooter>
        )}
      </Card>

      {results.length > 0 && (
        <ResultsHistory results={results} onClear={clearResults} />
      )}
    </div>
  );
}
