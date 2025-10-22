"use client";

import { useState } from "react";
import { codeSnippets } from "@/lib/code-snippets";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CodeView() {
  const [selectedWeek, setSelectedWeek] = useState(codeSnippets[0].week);
  const [copied, setCopied] = useState(false);
  
  const [displayedSnippet, setDisplayedSnippet] = useState(codeSnippets.find(s => s.week === selectedWeek));
  const [isFading, setIsFading] = useState(false);

  const handleWeekSelect = (week: number) => {
    if (week === selectedWeek) return;

    setCopied(false);
    setIsFading(true);
    setTimeout(() => {
        setSelectedWeek(week);
        const newSnippet = codeSnippets.find((snippet) => snippet.week === week);
        setDisplayedSnippet(newSnippet);
        setIsFading(false);
    }, 150); // half of transition duration
  };

  const handleCopy = () => {
    if (displayedSnippet) {
      navigator.clipboard.writeText(displayedSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-8">
      <ScrollArea className="w-full whitespace-nowrap rounded-lg border border-border">
        <div className="flex w-max space-x-2 p-2">
          {codeSnippets.map((snippet) => (
            <Button
              key={snippet.week}
              variant={selectedWeek === snippet.week ? "default" : "outline"}
              onClick={() => handleWeekSelect(snippet.week)}
              className={cn(
                "shrink-0 transition-all",
                selectedWeek !== snippet.week && "border-accent/50 text-accent hover:bg-accent hover:text-accent-foreground"
              )}
            >
              Week {snippet.week}: {snippet.title}
            </Button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <div className={cn("transition-opacity duration-300", isFading ? 'opacity-0' : 'opacity-100')}>
        {displayedSnippet && (
          <Card className="relative overflow-hidden bg-card shadow-lg border group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 border-b">
              <CardTitle className="text-lg font-medium text-foreground">
                {displayedSnippet.title}
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopy}
                aria-label="Copy code to clipboard"
                className="opacity-60 group-hover:opacity-100 transition-opacity"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-accent" />
                ) : (
                  <Copy className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <pre className="text-sm bg-transparent p-4 overflow-x-auto">
                <code className="font-code">{displayedSnippet.code}</code>
              </pre>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
