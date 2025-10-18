"use client"

import { Compass } from "lucide-react";

export default function ExplorePage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <Compass className="h-24 w-24 text-primary mb-4" />
      <h1 className="text-4xl font-bold font-headline text-foreground">Explore</h1>
      <p className="mt-2 text-lg text-muted-foreground">
        This is where you can discover more about the hidden gems of Odisha.
      </p>
      <p className="mt-2 text-lg text-muted-foreground">
        Content for this page is coming soon!
      </p>
    </div>
  );
}
