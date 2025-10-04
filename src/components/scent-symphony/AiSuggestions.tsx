'use client';

import React, { useState, useTransition } from 'react';
import type { PerfumeBlend } from '@/lib/types';
import { aiScentSuggestion, type AIScentSuggestionOutput } from '@/ai/flows/ai-scent-suggestion';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Sparkles, Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';

interface AiSuggestionsProps {
  blend: PerfumeBlend;
}

export default function AiSuggestions({ blend }: AiSuggestionsProps) {
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState<AIScentSuggestionOutput | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleGetSuggestions = () => {
    const selectedIngredients = [...blend.top, ...blend.middle, ...blend.base].map(i => i.name);

    if (selectedIngredients.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No Ingredients',
        description: 'Please add at least one ingredient to get AI suggestions.',
      });
      return;
    }

    startTransition(async () => {
      try {
        const result = await aiScentSuggestion({ selectedIngredients });
        setSuggestions(result);
        setIsOpen(true);
      } catch (error) {
        console.error("AI suggestion failed:", error);
        toast({
          variant: 'destructive',
          title: 'AI Error',
          description: 'Could not fetch suggestions at this time. Please try again later.',
        });
      }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button onClick={handleGetSuggestions} disabled={isPending} className="w-full">
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          AI Scent Suggestions
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary" />
            AI-Powered Pairings
          </DialogTitle>
          <DialogDescription>
            Harmonious combinations suggested by our AI perfumer.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
            {suggestions ? (
            <div className="space-y-4 text-sm">
                <div className="space-y-2">
                    <h4 className="font-semibold">Suggested Combinations:</h4>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        {suggestions.suggestedCombinations.map((combo, index) => (
                            <li key={index}>{combo}</li>
                        ))}
                    </ul>
                </div>
                {suggestions.reasoning && (
                <div className="space-y-2">
                    <h4 className="font-semibold">Reasoning:</h4>
                    <p className="text-muted-foreground whitespace-pre-wrap">{suggestions.reasoning}</p>
                </div>
                )}
            </div>
            ) : (
            <div className="flex items-center justify-center h-32">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
            )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
