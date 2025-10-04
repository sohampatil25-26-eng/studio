'use client';

import React from 'react';
import type { BlendIngredient, ScentNoteType } from '@/lib/types';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { ScentFamilyIcon } from '@/components/scent-symphony/icons';

interface SelectedIngredientProps {
  ingredient: BlendIngredient;
  onConcentrationChange: (id: string, noteType: ScentNoteType, value: number) => void;
  onRemoveIngredient: (id: string, noteType: ScentNoteType) => void;
}

export default function SelectedIngredient({
  ingredient,
  onConcentrationChange,
  onRemoveIngredient,
}: SelectedIngredientProps) {
  return (
    <div className="p-3 rounded-md bg-card/50">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <ScentFamilyIcon family={ingredient.family} className="h-5 w-5 text-accent" />
          <span className="font-semibold">{ingredient.name}</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => onRemoveIngredient(ingredient.id, ingredient.type)}
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Remove {ingredient.name}</span>
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <Slider
          value={[ingredient.concentration]}
          onValueChange={(value) => onConcentrationChange(ingredient.id, ingredient.type, value[0])}
          max={100}
          step={1}
          className="w-full"
        />
        <span className="text-sm font-mono w-12 text-right">{ingredient.concentration}%</span>
      </div>
    </div>
  );
}
