'use client';

import React from 'react';
import type { PerfumeBlend, ScentNoteType } from '@/lib/types';
import PerfumePyramid from './PerfumePyramid';
import ScentProfilePreview from './ScentProfilePreview';
import AiSuggestions from './AiSuggestions';
import SaveShare from './SaveShare';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface FragranceBuilderProps {
  blend: PerfumeBlend;
  onDrop: (noteType: ScentNoteType) => void;
  onConcentrationChange: (id: string, noteType: ScentNoteType, value: number) => void;
  onRemoveIngredient: (id: string, noteType: ScentNoteType) => void;
  clearBlend: () => void;
}

export default function FragranceBuilder({
  blend,
  onDrop,
  onConcentrationChange,
  onRemoveIngredient,
  clearBlend
}: FragranceBuilderProps) {
  const [perfumeName, setPerfumeName] = React.useState('My Creation');

  const namedBlend: PerfumeBlend = { ...blend, name: perfumeName };

  return (
    <ScrollArea className="h-full">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-headline text-primary">Design Your Signature Scent</h2>
            <p className="text-muted-foreground mt-2">Drag and drop notes from the library to build your perfume.</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Name Your Perfume</CardTitle>
            </CardHeader>
            <CardContent>
              <Input 
                value={perfumeName}
                onChange={(e) => setPerfumeName(e.target.value)}
                placeholder="e.g., Summer Breeze, Midnight Oud"
                className="text-lg"
              />
            </CardContent>
          </Card>
          
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <PerfumePyramid
              blend={blend}
              onDrop={onDrop}
              onConcentrationChange={onConcentrationChange}
              onRemoveIngredient={onRemoveIngredient}
            />
            <div className="space-y-8">
              <ScentProfilePreview blend={blend} />
              <AiSuggestions blend={blend} />
            </div>
          </div>
          
          <SaveShare blend={namedBlend} clearBlend={clearBlend} />
        </div>
      </div>
    </ScrollArea>
  );
}
