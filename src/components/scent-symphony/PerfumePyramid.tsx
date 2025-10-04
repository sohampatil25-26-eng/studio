'use client';

import React from 'react';
import { useDrop } from 'react-dnd';
import type { PerfumeBlend, ScentNoteType, BlendIngredient } from '@/lib/types';
import SelectedIngredient from './SelectedIngredient';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

interface NoteSectionProps {
  noteType: ScentNoteType;
  ingredients: BlendIngredient[];
  onDrop: (noteType: ScentNoteType) => void;
  onConcentrationChange: (id: string, noteType: ScentNoteType, value: number) => void;
  onRemoveIngredient: (id: string, noteType: ScentNoteType) => void;
}

const NoteSection = ({ noteType, ingredients, onDrop, onConcentrationChange, onRemoveIngredient }: NoteSectionProps) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'scent',
    drop: () => onDrop(noteType),
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  const titleMap: Record<ScentNoteType, string> = {
    top: 'Top Notes (The Opening)',
    middle: 'Middle Notes (The Heart)',
    base: 'Base Notes (The Foundation)',
  };

  return (
    <div ref={drop} className={cn(
      "p-4 rounded-lg border-2 border-dashed transition-colors",
      isOver ? 'border-primary bg-primary/10' : 'border-border',
      'flex flex-col gap-4'
    )}>
      <h3 className="text-lg font-semibold font-headline text-center text-foreground/80">{titleMap[noteType]}</h3>
      {ingredients.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-4">Drop {noteType} notes here</p>
      ) : (
        <div className="space-y-3">
          {ingredients.map((ingredient, index) => (
            <React.Fragment key={ingredient.id}>
              <SelectedIngredient
                ingredient={ingredient}
                onConcentrationChange={onConcentrationChange}
                onRemoveIngredient={onRemoveIngredient}
              />
              {index < ingredients.length - 1 && <Separator />}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};


interface PerfumePyramidProps {
  blend: PerfumeBlend;
  onDrop: (noteType: ScentNoteType) => void;
  onConcentrationChange: (id: string, noteType: ScentNoteType, value: number) => void;
  onRemoveIngredient: (id: string, noteType: ScentNoteType) => void;
}

export default function PerfumePyramid({
  blend,
  onDrop,
  onConcentrationChange,
  onRemoveIngredient
}: PerfumePyramidProps) {
  return (
    <div className="space-y-6">
      <NoteSection
        noteType="top"
        ingredients={blend.top}
        onDrop={onDrop}
        onConcentrationChange={onConcentrationChange}
        onRemoveIngredient={onRemoveIngredient}
      />
      <NoteSection
        noteType="middle"
        ingredients={blend.middle}
        onDrop={onDrop}
        onConcentrationChange={onConcentrationChange}
        onRemoveIngredient={onRemoveIngredient}
      />
      <NoteSection
        noteType="base"
        ingredients={blend.base}
        onDrop={onDrop}
        onConcentrationChange={onConcentrationChange}
        onRemoveIngredient={onRemoveIngredient}
      />
    </div>
  );
}
