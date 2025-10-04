'use client';

import React from 'react';
import { useDrag } from 'react-dnd';
import type { Scent, ScentFamily } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ScentFamilyIcon } from '@/components/scent-symphony/icons';
import { Search } from 'lucide-react';

interface ScentLibraryProps {
  scents: Scent[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  familyFilter: string;
  setFamilyFilter: (family: string) => void;
  scentFamilies: ScentFamily[];
  onDragStart: (scent: Scent) => void;
}

const DraggableScentItem = ({ scent, onDragStart }: { scent: Scent; onDragStart: (scent: Scent) => void }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'scent',
    item: scent,
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      onDragStart={() => onDragStart(scent)}
      className={`cursor-grab transition-opacity ${isDragging ? 'opacity-50' : 'opacity-100'}`}
    >
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <ScentFamilyIcon family={scent.family} className="h-5 w-5 text-primary" />
              {scent.name}
            </CardTitle>
            <div className="text-xs capitalize px-2 py-1 rounded-full bg-muted text-muted-foreground">{scent.type}</div>
          </div>
          <CardDescription className="text-sm pt-1">{scent.description}</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};


export default function ScentLibrary({
  scents,
  searchTerm,
  setSearchTerm,
  familyFilter,
  setFamilyFilter,
  scentFamilies,
  onDragStart
}: ScentLibraryProps) {
  return (
    <aside className="border-r bg-background/50 flex flex-col h-full">
      <div className="p-4 space-y-4 border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search scents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={familyFilter} onValueChange={setFamilyFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by scent family" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Families</SelectItem>
            {scentFamilies.map((family) => (
              <SelectItem key={family} value={family}>{family}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-3">
          {scents.map((scent) => (
            <DraggableScentItem key={scent.id} scent={scent} onDragStart={onDragStart} />
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
