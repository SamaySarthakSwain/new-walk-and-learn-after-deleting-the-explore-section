"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, User, Landmark, Volume2, Square, Compass } from "lucide-react";

import { monuments, type Monument } from "@/lib/monuments";
import { hiddenGems, type HiddenGem } from "@/lib/hidden-gems";
import placeholderImagesData from "@/lib/placeholder-images.json";
import MapProvider from "@/components/map-provider";
import MonumentsMap from "@/components/monuments-map";
import MonumentCard from "@/components/monument-card";
import RouteFinder from "@/components/route-finder";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

type User = {
  name: string;
};

type RouteRequest = {
  start: google.maps.LatLngLiteral;
  destination: google.maps.LatLngLiteral;
  waypoints: google.maps.DirectionsWaypoint[];
};

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] =
    useState<google.maps.LatLngLiteral | null>(null);
  const [selectedMonumentId, setSelectedMonumentId] = useState<string | null>(
    null
  );
  const [route, setRoute] = useState<RouteRequest | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMonumentId, setSpeakingMonumentId] = useState<string | null>(
    null
  );

  const { placeholderImages } = placeholderImagesData;
  const allMonuments = [...monuments, ...hiddenGems];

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

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Error getting user location:", error);
          // Default to Bhubaneswar if geolocation fails/is denied
          setUserLocation({ lat: 20.2961, lng: 85.8245 });
        }
      );
    } else {
      // Default to Bhubaneswar if geolocation is not supported
      setUserLocation({ lat: 20.2961, lng: 85.8245 });
    }
  }, []);

  const handleFindRoute = (
    start: google.maps.LatLngLiteral,
    destinationId: string
  ) => {
    const destinationMonument = allMonuments.find((m) => m.id === destinationId);
    if (!destinationMonument) return;

    const waypoints = allMonuments
      .filter((m) => m.id !== destinationId)
      .map((m) => ({
        location: m.coordinates,
        stopover: true,
      }));

    setRoute({
      start,
      destination: destinationMonument.coordinates,
      waypoints,
    });
    setSelectedMonumentId(destinationId);
  };

  const handleNarrate = (monument: Monument | HiddenGem) => {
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
    <MapProvider>
      <div className="flex h-screen w-full flex-col font-body">
        <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card/80 px-4 shadow-sm backdrop-blur-sm md:px-8">
          <div className="flex items-center gap-2">
            <Landmark className="h-7 w-7 text-primary" />
            <h1 className="font-headline text-xl font-bold text-foreground md:text-2xl">
              Odisha Explorer
            </h1>
          </div>
          <div className="flex items-center gap-3 rounded-full bg-secondary p-2 pr-4">
            <User className="h-6 w-6 text-accent" />
            <span className="text-sm font-semibold text-accent-foreground">
              Welcome, {user.name}!
            </span>
          </div>
        </header>

        <div className="border-b bg-background/50 p-4">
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

        <main className="flex-1 overflow-hidden">
          <div className="grid h-full md:grid-cols-12">
            <div className="flex h-full flex-col overflow-y-auto md:col-span-5 lg:col-span-4">
              <div className="p-4">
                <RouteFinder
                  monuments={allMonuments}
                  onFindRoute={handleFindRoute}
                  userLocation={userLocation}
                />
              </div>
            </div>
            <div className="relative hidden h-full md:col-span-7 md:block lg:col-span-8">
              <MonumentsMap
                monuments={allMonuments}
                userLocation={userLocation}
                selectedMonumentId={selectedMonumentId}
                onMarkerClick={(id) => setSelectedMonumentId(id)}
                route={route}
              />
            </div>
          </div>
        </main>
        
        <div className="border-t bg-background/50 p-4">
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
      </div>
    </MapProvider>
  );
}
