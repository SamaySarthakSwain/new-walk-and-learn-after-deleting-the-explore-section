"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { monuments, type Monument } from "@/lib/monuments";
import { hiddenGems, type HiddenGem } from "@/lib/hidden-gems";
import { nearbyGems, type NearbyGem } from "@/lib/nearby-gems";
import MapProvider from "@/components/map-provider";
import MonumentsMap from "@/components/monuments-map";
import RouteFinder from "@/components/route-finder";

type User = {
  name: string;
};

type RouteRequest = {
  start: google.maps.LatLngLiteral;
  destination: google.maps.LatLngLiteral;
  waypoints: google.maps.DirectionsWaypoint[];
};

const NIST_LOCATION = { lat: 19.2238, lng: 84.8058 }; // NIST University, Berhampur

export default function MapsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] =
    useState<google.maps.LatLngLiteral | null>(null);
  const [selectedMonumentId, setSelectedMonumentId] = useState<string | null>(
    null
  );
  const [route, setRoute] = useState<RouteRequest | null>(null);

  const allMonuments = [...monuments, ...hiddenGems, ...nearbyGems];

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
          // Default to NIST University if geolocation fails/is denied
          setUserLocation(NIST_LOCATION);
        }
      );
    } else {
      // Default to NIST University if geolocation is not supported
      setUserLocation(NIST_LOCATION);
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
  
  if (loading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <MapProvider>
      <div className="grid h-[calc(100vh-4rem)] md:grid-cols-12">
        <div className="flex h-full flex-col overflow-y-auto md:col-span-5 lg:col-span-4 p-4">
          <RouteFinder
            monuments={allMonuments}
            onFindRoute={handleFindRoute}
            userLocation={userLocation}
          />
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
    </MapProvider>
  );
}
