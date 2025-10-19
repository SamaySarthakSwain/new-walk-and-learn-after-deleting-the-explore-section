"use client";

import { useEffect, useState } from "react";
import { Map, AdvancedMarker, useMap } from "@vis.gl/react-google-maps";
import type { Monument } from "@/lib/monuments";
import { Landmark } from "lucide-react";
import { HiddenGem } from "@/lib/hidden-gems";
import type { NearbyGem } from "@/lib/nearby-gems";

type Props = {
  monuments: (Monument | HiddenGem | NearbyGem)[];
  userLocation: google.maps.LatLngLiteral | null;
  selectedMonumentId: string | null;
  onMarkerClick: (id: string) => void;
  route: {
    start: google.maps.LatLngLiteral;
    destination: google.maps.LatLngLiteral;
    waypoints: google.maps.DirectionsWaypoint[];
  } | null;
};

const DirectionsRenderer = ({ route }: { route: Props["route"] }) => {
  const map = useMap();
  const [directionsService, setDirectionsService] =
    useState<google.maps.DirectionsService | null>(null);
  const [directionsRenderer, setDirectionsRenderer] =
    useState<google.maps.DirectionsRenderer | null>(null);

  useEffect(() => {
    if (map) {
      setDirectionsService(new window.google.maps.DirectionsService());
      setDirectionsRenderer(
        new window.google.maps.DirectionsRenderer({
          map,
          suppressMarkers: true, // We use our own markers
          polylineOptions: {
            strokeColor: "hsl(var(--primary))",
            strokeOpacity: 0.8,
            strokeWeight: 6,
          },
        })
      );
    }
  }, [map]);

  useEffect(() => {
    if (directionsService && directionsRenderer && route) {
      directionsService.route(
        {
          origin: route.start,
          destination: route.destination,
          waypoints: route.waypoints,
          optimizeWaypoints: true,
          travelMode: google.maps.TravelMode.DRIVING,
        },
        (response, status) => {
          if (status === "OK") {
            directionsRenderer.setDirections(response);
          } else {
            console.error("Directions request failed due to " + status);
          }
        }
      );
    } else if (directionsRenderer) {
      // Clear route from map
      directionsRenderer.setDirections({ routes: [] });
    }
  }, [directionsService, directionsRenderer, route]);

  return null;
};

export default function MonumentsMap({
  monuments,
  userLocation,
  selectedMonumentId,
  onMarkerClick,
  route,
}: Props) {
  const center = { lat: 19.2238, lng: 84.8058 }; // NIST University, Berhampur

  return (
    <Map
      defaultCenter={center}
      defaultZoom={9}
      mapId="odisha_explorer_map"
      gestureHandling={"greedy"}
      disableDefaultUI={true}
      className="h-full w-full"
    >
      {userLocation && (
        <AdvancedMarker position={userLocation}>
          <div className="h-5 w-5 animate-pulse rounded-full bg-blue-500 ring-4 ring-blue-300 ring-opacity-75"></div>
        </AdvancedMarker>
      )}

      {monuments.map((monument) => {
        const isSelected = selectedMonumentId === monument.id;
        return (
          <AdvancedMarker
            key={monument.id}
            position={monument.coordinates}
            onClick={() => onMarkerClick(monument.id)}
          >
            <div className={`transition-transform duration-300 ${isSelected ? 'scale-125' : 'scale-100'}`}>
              <Landmark
                className={`h-8 w-8 cursor-pointer drop-shadow-lg transition-colors duration-300 ${
                  isSelected
                    ? "text-primary"
                    : "text-accent hover:text-primary"
                }`}
                strokeWidth={isSelected ? 2.5 : 2}
              />
            </div>
          </AdvancedMarker>
        );
      })}
      
      <DirectionsRenderer route={route} />
    </Map>
  );
}
