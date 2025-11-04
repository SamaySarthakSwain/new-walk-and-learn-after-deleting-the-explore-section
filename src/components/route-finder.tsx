"use client";

import { useState, useEffect } from "react";
import type { Monument } from "@/lib/monuments";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { MapPin } from "lucide-react";
import type { HiddenGem } from "@/lib/hidden-gems";
import type { NearbyGem } from "@/lib/nearby-gems";

type Props = {
  monuments: (Monument | HiddenGem | NearbyGem)[];
  userLocation: google.maps.LatLngLiteral | null;
  onFindRoute: (
    start: google.maps.LatLngLiteral,
    destinationId: string
  ) => void;
};

export default function RouteFinder({
  monuments,
  userLocation,
  onFindRoute,
}: Props) {
  const [destination, setDestination] = useState<string>("");
  const [startPointOption, setStartPointOption] = useState<string>("my-location");
  const [startPoint, setStartPoint] = useState<string>("");
  const [customStartPoint, setCustomStartPoint] = useState("");

  useEffect(() => {
    if (userLocation && startPointOption === "my-location") {
      setStartPoint(`${userLocation.lat.toFixed(6)}, ${userLocation.lng.toFixed(6)}`);
    } else if (startPointOption.startsWith('monument-')) {
        const monumentId = startPointOption.replace('monument-', '');
        const monument = monuments.find(m => m.id === monumentId);
        if (monument) {
            setStartPoint(`${monument.coordinates.lat}, ${monument.coordinates.lng}`);
        }
    } else if (startPointOption === 'custom') {
        setStartPoint(customStartPoint);
    }
  }, [startPointOption, userLocation, monuments, customStartPoint]);


  const handleFindRoute = () => {
    if (!destination || !startPoint) return;

    const [lat, lng] = startPoint.split(",").map(parseFloat);
    if (isNaN(lat) || isNaN(lng)) {
      alert("Invalid start point format. Please use 'lat, lng'.");
      return;
    }

    onFindRoute({ lat, lng }, destination);
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <MapPin className="h-6 w-6 text-primary"/>
            Plan Your Heritage Tour
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="start-point">Starting Point</Label>
          <Select value={startPointOption} onValueChange={setStartPointOption}>
            <SelectTrigger id="start-point">
              <SelectValue placeholder="Select a starting point" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="my-location" disabled={!userLocation}>My Location</SelectItem>
                {monuments.filter(m => m.city).map((monument) => (
                    <SelectItem key={monument.id} value={`monument-${monument.id}`}>
                    {monument.name}
                    </SelectItem>
                ))}
                <SelectItem value="custom">Custom Coordinates</SelectItem>
            </SelectContent>
          </Select>
          {startPointOption === 'custom' && (
             <Input
              id="custom-start-point"
              placeholder="e.g., 20.2961, 85.8245"
              value={customStartPoint}
              onChange={(e) => setCustomStartPoint(e.target.value)}
              className="mt-2"
            />
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="destination">Destination Monument</Label>
          <Select value={destination} onValueChange={setDestination}>
            <SelectTrigger id="destination">
              <SelectValue placeholder="Select a monument" />
            </SelectTrigger>
            <SelectContent>
              {monuments.map((monument) => (
                <SelectItem key={monument.id} value={monument.id}>
                  {monument.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button
          className="w-full font-bold"
          onClick={handleFindRoute}
          disabled={!startPoint || !destination}
        >
          Find Route
        </Button>
      </CardContent>
    </Card>
  );
}
