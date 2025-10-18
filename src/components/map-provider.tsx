"use client";

import { APIProvider } from "@vis.gl/react-google-maps";
import type { ReactNode } from "react";

// It's recommended to store the API key in an environment variable.
// Create a .env.local file in the root of your project and add:
// NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="YOUR_API_KEY"
const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

export default function MapProvider({ children }: { children: ReactNode }) {
  if (!API_KEY) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-muted">
        <div className="text-center">
          <p className="font-semibold text-destructive">Missing Google Maps API Key</p>
          <p className="text-sm text-muted-foreground">Please provide an API key to display the map.</p>
        </div>
      </div>
    );
  }
  return <APIProvider apiKey={API_KEY}>{children}</APIProvider>;
}
