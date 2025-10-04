'use client';

import React, { useState } from 'react';
import { PerfumeBlend } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Share2, Printer, Copy, Eraser } from 'lucide-react';
import RecipeCard from './RecipeCard';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';

interface SaveShareProps {
  blend: PerfumeBlend;
  clearBlend: () => void;
}

export default function SaveShare({ blend, clearBlend }: SaveShareProps) {
  const { toast } = useToast();
  const [shareableLink, setShareableLink] = useState('');

  const generateShareLink = () => {
    try {
      const blendJson = JSON.stringify(blend);
      const base64Blend = btoa(blendJson);
      const link = `${window.location.origin}${window.location.pathname}?blend=${base64Blend}`;
      setShareableLink(link);
    } catch(e) {
      console.error("Error generating share link", e);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not generate share link.',
      })
    }
  };
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareableLink).then(() => {
      toast({
        title: 'Copied to clipboard!',
        description: 'You can now share your perfume blend.',
      });
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const allIngredients = [...blend.top, ...blend.middle, ...blend.base];

  return (
    <div className="p-6 rounded-lg border bg-card text-card-foreground">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button variant="outline" onClick={clearBlend}>
          <Eraser className="mr-2 h-4 w-4" />
          Clear & Start Over
        </Button>

        <Dialog onOpenChange={(open) => open && generateShareLink()}>
          <DialogTrigger asChild>
            <Button disabled={allIngredients.length === 0}>
              <Share2 className="mr-2 h-4 w-4" />
              Share Blend
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Share your Creation</DialogTitle>
              <DialogDescription>
                Anyone with this link will be able to view your perfume blend.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center space-x-2">
              <Input id="link" value={shareableLink} readOnly />
              <Button type="submit" size="sm" className="px-3" onClick={copyToClipboard}>
                <span className="sr-only">Copy</span>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button disabled={allIngredients.length === 0}>
              <Printer className="mr-2 h-4 w-4" />
              Print Recipe Card
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Perfume Recipe Card</DialogTitle>
              <DialogDescription>
                Your signature scent recipe, ready to be printed.
              </DialogDescription>
            </DialogHeader>
            <div id="printable-recipe">
              <RecipeCard blend={blend} />
            </div>
            <DialogFooter>
              <Button onClick={handlePrint}>Print</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <style jsx global>{`
          @media print {
            body * {
              visibility: hidden;
            }
            #printable-recipe, #printable-recipe * {
              visibility: visible;
            }
            #printable-recipe {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
