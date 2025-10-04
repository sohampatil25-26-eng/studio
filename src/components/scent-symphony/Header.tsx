import { FlaskConical } from 'lucide-react';

export default function Header() {
  return (
    <header className="py-4 px-4 sm:px-6 lg:px-8 border-b border-border/80 bg-background/80 backdrop-blur-sm sticky top-0 z-20">
      <div className="container mx-auto flex items-center gap-3">
        <FlaskConical className="h-6 w-6 text-primary" />
        <h1 className="text-2xl lg:text-3xl font-headline text-foreground tracking-wide">Scent Symphony</h1>
      </div>
    </header>
  );
}
