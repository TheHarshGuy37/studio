"use client";

import type { TestResult } from "@/hooks/use-typing-test";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trash2 } from "lucide-react";

export function ResultsHistory({
  results,
  onClear,
}: {
  results: TestResult[];
  onClear: () => void;
}) {
  return (
    <Card className="shadow-lg border-2 border-primary/20">
      <CardHeader>
        <CardTitle>Typing History</CardTitle>
        <CardDescription>
          A log of your previous typing test sessions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ScrollArea className="h-full">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">WPM</TableHead>
                  <TableHead className="text-right">Accuracy</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {results.length > 0 ? (
                  results.map((result) => (
                    <TableRow key={result.date}>
                      <TableCell>
                        {new Date(result.date).toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right font-medium text-primary">
                        {result.wpm}
                      </TableCell>
                      <TableCell className="text-right font-medium text-primary">
                        {result.accuracy}%
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center h-24">
                      No results yet. Complete a test to see your history.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </ScrollArea>
        </div>
      </CardContent>
      {results.length > 0 && (
        <CardFooter className="justify-end">
          <Button variant="destructive" onClick={onClear}>
            <Trash2 className="mr-2 h-4 w-4" />
            Clear History
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
