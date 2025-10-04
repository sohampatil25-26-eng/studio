import React from 'react';
import { Flower2, Sprout, Citrus, Sparkles, Flame, Grape, Waves, Leaf, type LucideProps } from 'lucide-react';
import type { ScentFamily } from '@/lib/types';

export const scentFamilyIcons: Record<ScentFamily, React.FC<LucideProps>> = {
  Floral: Flower2,
  Woody: Sprout,
  Citrus: Citrus,
  Oriental: Sparkles,
  Spicy: Flame,
  Fruity: Grape,
  Aquatic: Waves,
  Green: Leaf,
};

export const ScentFamilyIcon = ({ family, ...props }: { family: ScentFamily } & LucideProps) => {
  const Icon = scentFamilyIcons[family];
  return Icon ? <Icon {...props} /> : null;
};
