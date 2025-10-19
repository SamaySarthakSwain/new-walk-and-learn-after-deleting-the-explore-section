"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Landmark, Compass, Pin } from "lucide-react";

import { monuments, type Monument } from "@/lib/monuments";
import { hiddenGems, type HiddenGem } from "@/lib/hidden-gems";
import { nearbyGems, type NearbyGem } from "@/lib/nearby-gems";
import placeholderImagesData from "@/lib/placeholder-images.json";
import MonumentCard from "@/components/monument-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type User = {
  name: string;
};

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedMonumentId, setSelectedMonumentId] = useState<string | null>(
    null
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMonumentId, setSpeakingMonumentId] = useState<string | null>(
    null
  );

  const { placeholderImages } = placeholderImagesData;

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("odishaExplorerUser");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        router.push("/login");
      }
    } catch (error) {
      console.error("Could not read from localStorage", error);
      router.push("/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleNarrate = (monument: Monument | HiddenGem | NearbyGem) => {
    if (typeof window.speechSynthesis === "undefined") {
      alert("Text-to-speech is not supported in your browser.");
      return;
    }

    if (isSpeaking && speakingMonumentId === monument.id) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setSpeakingMonumentId(null);
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        `${monument.name}. ${monument.description}`
      );
      utterance.lang = "en-US";
      utterance.onstart = () => {
        setIsSpeaking(true);
        setSpeakingMonumentId(monument.id);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setSpeakingMonumentId(null);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setSpeakingMonumentId(null);
      };
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    return () => {
      // Cleanup speech synthesis on component unmount
      if (typeof window.speechSynthesis !== "undefined") {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (loading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
      <div className="flex h-full w-full flex-col font-body">
        <div className="border-b bg-background/50 p-4">
          <h2 className="font-headline text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Landmark className="h-7 w-7 text-primary"/>
            Famous Monuments
          </h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {monuments.map((monument) => {
                const placeholder = placeholderImages.find(
                  (p) => p.id === monument.imageId
                );
                return (
                  <CarouselItem key={monument.id} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                    <div className="p-1 h-full">
                      <MonumentCard
                        monument={monument}
                        imageUrl={placeholder?.imageUrl || ""}
                        imageHint={placeholder?.imageHint || ""}
                        isHighlighted={selectedMonumentId === monument.id}
                        onSelect={() =>
                          setSelectedMonumentId(
                            selectedMonumentId === monument.id
                              ? null
                              : monument.id
                          )
                        }
                        isSpeaking={
                          isSpeaking && speakingMonumentId === monument.id
                        }
                        onNarrate={() => handleNarrate(monument)}
                      />
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="absolute left-[-10px] top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-[-10px] top-1/2 -translate-y-1/2" />
          </Carousel>
        </div>

        <div className="border-t bg-background/50 p-4 mt-8">
           <h2 className="font-headline text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Compass className="h-7 w-7 text-primary"/>
            Lets Explore the hidden gems
          </h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {hiddenGems.map((gem) => {
                const placeholder = placeholderImages.find(
                  (p) => p.id === gem.imageId
                );
                return (
                  <CarouselItem key={gem.id} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                    <div className="p-1 h-full">
                      <MonumentCard
                        monument={gem}
                        imageUrl={placeholder?.imageUrl || ""}
                        imageHint={placeholder?.imageHint || ""}
                        isHighlighted={selectedMonumentId === gem.id}
                        onSelect={() =>
                          setSelectedMonumentId(
                            selectedMonumentId === gem.id
                              ? null
                              : gem.id
                          )
                        }
isSpeaking={
                          isSpeaking && speakingMonumentId === gem.id
                        }
                        onNarrate={() => handleNarrate(gem)}
                      />
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="absolute left-[-10px] top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-[-10px] top-1/2 -translate-y-1/2" />
          </Carousel>
        </div>

        <div className="border-t bg-background/50 p-4 mt-8">
           <h2 className="font-headline text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Pin className="h-7 w-7 text-primary"/>
            Lets discover the nearby gems
          </h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {nearbyGems.map((gem) => {
                const placeholder = placeholderImages.find(
                  (p) => p.id === gem.imageId
                );
                return (
                  <CarouselItem key={gem.id} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                    <div className="p-1 h-full">
                      <MonumentCard
                        monument={gem}
                        imageUrl={placeholder?.imageUrl || ""}
                        imageHint={placeholder?.imageHint || ""}
                        isHighlighted={selectedMonumentId === gem.id}
                        onSelect={() =>
                          setSelectedMonumentId(
                            selectedMonumentId === gem.id
                              ? null
                              : gem.id
                          )
                        }
                        isSpeaking={
                          isSpeaking && speakingMonumentId === gem.id
                        }
                        onNarrate={() => handleNarrate(gem)}
                      />
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="absolute left-[-10px] top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-[-10px] top-1/2 -translate-y-1/2" />
          </Carousel>
        </div>
      </div>
  );
}