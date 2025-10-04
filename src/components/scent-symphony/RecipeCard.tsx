import React from 'react';
import type { PerfumeBlend, BlendIngredient } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { ScentFamilyIcon } from './icons';
import { FlaskConical } from 'lucide-react';

interface RecipeCardProps {
  blend: PerfumeBlend;
}

const NoteList = ({ title, ingredients }: { title: string; ingredients: BlendIngredient[] }) => {
  if (ingredients.length === 0) return null;
  
  return (
    <div>
      <h4 className="font-semibold text-primary/80">{title}</h4>
      <ul className="mt-2 space-y-1 text-sm text-foreground/80">
        {ingredients.map(ing => (
          <li key={ing.id} className="flex justify-between items-center">
            <span className='flex items-center gap-2'>
              <ScentFamilyIcon family={ing.family} className="h-4 w-4 text-accent" />
              {ing.name}
            </span>
            <span>{ing.concentration}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
};


export default function RecipeCard({ blend }: RecipeCardProps) {
  return (
    <div className="p-8 border rounded-lg bg-background font-body">
      <div className="text-center mb-6">
        <div className="flex justify-center items-center gap-2">
          <FlaskConical className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-headline tracking-wide">Scent Symphony</h2>
        </div>
        <p className="text-muted-foreground text-sm">Your Personal Blend Recipe</p>
      </div>
      
      <h3 className="text-xl font-bold text-center font-headline mb-6">{blend.name || 'My Creation'}</h3>
      
      <div className="space-y-6">
        <NoteList title="Top Notes" ingredients={blend.top} />
        <NoteList title="Middle Notes" ingredients={blend.middle} />
        <NoteList title="Base Notes" ingredients={blend.base} />
      </div>

      <Separator className="my-6" />

      <div className="text-xs text-muted-foreground text-center">
        Created with Scent Symphony
      </div>
    </div>
  );
}
