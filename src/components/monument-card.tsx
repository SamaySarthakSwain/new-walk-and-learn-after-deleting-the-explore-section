"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Square, Volume2 } from "lucide-react";
import type { Monument } from "@/lib/monuments";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";
import type { HiddenGem } from "@/lib/hidden-gems";
import type { NearbyGem } from "@/lib/nearby-gems";

type Props = {
  monument: Monument | HiddenGem | NearbyGem;
  imageUrl: string;
  imageHint: string;
  isHighlighted: boolean;
  onSelect: () => void;
  isSpeaking: boolean;
  onNarrate: () => void;
};

export default function MonumentCard({
  monument,
  imageUrl,
  imageHint,
  isHighlighted,
  onSelect,
  isSpeaking,
  onNarrate,
}: Props) {
  return (
    <Card
      className={cn(
        "flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out cursor-pointer hover:shadow-xl",
        isHighlighted
          ? "ring-4 ring-primary ring-offset-2 ring-offset-background scale-105"
          : "shadow-md"
      )}
      onClick={onSelect}
    >
      <div className="relative h-48 w-full">
        <Image
          src={imageUrl}
          alt={monument.name}
          data-ai-hint={imageHint}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-4">
          <CardTitle className="font-headline text-2xl text-white">
            {monument.name}
          </CardTitle>
          <Badge variant="secondary" className="mt-1">{monument.city}</Badge>
        </div>
      </div>
      <CardContent className="p-4 pt-2 flex-grow">
        <CardDescription>{monument.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0 mt-auto">
        <Button
          variant="outline"
          size="sm"
          onClick={(e) => {
            e.stopPropagation(); // Prevent card selection when clicking button
            onNarrate();
          }}
          className="w-full"
        >
          {isSpeaking ? (
            <>
              <Square className="mr-2 h-4 w-4" />
              Stop Narration
            </>
          ) : (
            <>
              <Volume2 className="mr-2 h-4 w-4" />
              Narrate
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}