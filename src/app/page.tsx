"use client";

import React, { useState, useMemo, useCallback, useTransition, useEffect } from 'react';
import type { Scent, PerfumeBlend, ScentNoteType, BlendIngredient } from '@/lib/types';
import { scents as allScents, scentFamilies } from '@/app/data/scents';
import { useIsMobile } from '@/hooks/use-mobile';
import Header from '@/components/scent-symphony/Header';
import ScentLibrary from '@/components/scent-symphony/ScentLibrary';
import FragranceBuilder from '@/components/scent-symphony/FragranceBuilder';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { FlaskConical } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

const initialBlend: PerfumeBlend = {
  top: [],
  middle: [],
  base: [],
};

export default function Home() {
  const [blend, setBlend] = useState<PerfumeBlend>(initialBlend);
  const [searchTerm, setSearchTerm] = useState('');
  const [familyFilter, setFamilyFilter] = useState('all');
  const [draggedScent, setDraggedScent] = useState<Scent | null>(null);
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
  
  const isMobile = useIsMobile();
  const { toast } = useToast();

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const blendData = params.get('blend');
      if (blendData) {
        const decodedBlend = JSON.parse(atob(blendData));
        setBlend(decodedBlend);
        toast({
          title: "Blend Loaded",
          description: "Your shared perfume blend has been loaded.",
        });
      }
    } catch (error) {
      console.error("Failed to load blend from URL:", error);
      toast({
        variant: "destructive",
        title: "Error Loading Blend",
        description: "Could not load the shared perfume blend from the URL.",
      });
    }
  }, [toast]);

  const filteredScents = useMemo(() => {
    return allScents.filter(scent =>
      scent.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (familyFilter === 'all' || scent.family === familyFilter)
    );
  }, [searchTerm, familyFilter]);

  const handleDragStart = useCallback((scent: Scent) => {
    setDraggedScent(scent);
  }, []);

  const handleDrop = useCallback((noteType: ScentNoteType) => {
    if (!draggedScent) return;

    if (draggedScent.type !== noteType) {
      toast({
        variant: 'destructive',
        title: 'Note Mismatch',
        description: `${draggedScent.name} is a ${draggedScent.type} note, not a ${noteType} note.`,
      });
      return;
    }

    if (blend[noteType].some(ingredient => ingredient.id === draggedScent.id)) {
      toast({
        variant: 'destructive',
        title: 'Ingredient Already Added',
        description: `${draggedScent.name} is already in your ${noteType} notes.`,
      });
      return;
    }

    const newIngredient: BlendIngredient = { ...draggedScent, concentration: 50 };
    setBlend(prevBlend => ({
      ...prevBlend,
      [noteType]: [...prevBlend[noteType], newIngredient],
    }));
    setDraggedScent(null);
    if(isMobile) setIsMobileSheetOpen(false);
  }, [draggedScent, blend, toast, isMobile]);

  const handleConcentrationChange = useCallback((id: string, noteType: ScentNoteType, value: number) => {
    setBlend(prevBlend => ({
      ...prevBlend,
      [noteType]: prevBlend[noteType].map(ing =>
        ing.id === id ? { ...ing, concentration: value } : ing
      ),
    }));
  }, []);
  
  const handleRemoveIngredient = useCallback((id: string, noteType: ScentNoteType) => {
    setBlend(prevBlend => ({
      ...prevBlend,
      [noteType]: prevBlend[noteType].filter(ing => ing.id !== id),
    }));
  }, []);

  const clearBlend = useCallback(() => {
    setBlend(initialBlend);
    toast({
      title: "Blend Cleared",
      description: "Your canvas is fresh and ready for a new creation.",
    });
  }, [toast]);

  const scentLibraryComponent = (
    <ScentLibrary
      scents={filteredScents}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      familyFilter={familyFilter}
      setFamilyFilter={setFamilyFilter}
      scentFamilies={scentFamilies}
      onDragStart={handleDragStart}
    />
  );

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-col h-screen bg-background">
        <Header />
        <main className="flex-1 overflow-hidden">
          {isMobile ? (
            <>
              <Sheet open={isMobileSheetOpen} onOpenChange={setIsMobileSheetOpen}>
                <div className="p-4 border-b">
                  <SheetTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <FlaskConical className="mr-2 h-4 w-4" />
                      Open Scent Library
                    </Button>
                  </SheetTrigger>
                </div>
                <SheetContent side="left" className="p-0 w-[85vw]">
                  <SheetHeader className="p-4 border-b">
                    <SheetTitle>Scent Library</SheetTitle>
                  </SheetHeader>
                  {scentLibraryComponent}
                </SheetContent>
              </Sheet>
              <FragranceBuilder
                blend={blend}
                onDrop={handleDrop}
                onConcentrationChange={handleConcentrationChange}
                onRemoveIngredient={handleRemoveIngredient}
                clearBlend={clearBlend}
              />
            </>
          ) : (
            <div className="grid grid-cols-[340px_1fr] lg:grid-cols-[400px_1fr] h-full">
              {scentLibraryComponent}
              <FragranceBuilder
                blend={blend}
                onDrop={handleDrop}
                onConcentrationChange={handleConcentrationChange}
                onRemoveIngredient={handleRemoveIngredient}
                clearBlend={clearBlend}
              />
            </div>
          )}
        </main>
      </div>
    </DndProvider>
  );
}