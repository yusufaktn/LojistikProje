/// <reference types="google.maps" />
import { useState, useCallback, useRef, useEffect } from 'react';
import type { Coordinates } from '@/types';

// Extend Window interface for google property
declare global {
  interface Window {
    google?: typeof google;
  }
}

export interface DirectionsResult {
  distance: {
    value: number;
    text: string;
  };
  duration: {
    value: number;
    text: string;
  };
  polyline: string;
  tollInfo: {
    hasTolls: boolean;
    estimatedCost?: number;
  };
  fuelEstimate: {
    liters: number;
    cost: number;
  };
  bounds: google.maps.LatLngBounds | null;
  steps: google.maps.DirectionsStep[];
}

interface UseGoogleMapsRouteReturn {
  calculateRoute: (
    origin: Coordinates,
    destination: Coordinates,
    waypoints?: Coordinates[]
  ) => Promise<DirectionsResult | null>;
  isCalculating: boolean;
  error: string | null;
  directionsResult: google.maps.DirectionsResult | null;
}

// Average fuel consumption for trucks (liters per 100km)
const TRUCK_FUEL_CONSUMPTION = 32;
// Average fuel price in Turkey (TL per liter)
const FUEL_PRICE_PER_LITER = 43;
// Average toll cost per km on Turkish highways (TL)
const TOLL_COST_PER_KM = 1.2;

export function useGoogleMapsRoute(): UseGoogleMapsRouteReturn {
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [directionsResult, setDirectionsResult] = useState<google.maps.DirectionsResult | null>(null);
  
  const directionsServiceRef = useRef<google.maps.DirectionsService | null>(null);

  // Initialize DirectionsService when Google Maps is loaded
  useEffect(() => {
    if (window.google?.maps && !directionsServiceRef.current) {
      directionsServiceRef.current = new google.maps.DirectionsService();
    }
  }, []);

  const calculateRoute = useCallback(
    async (
      origin: Coordinates,
      destination: Coordinates,
      waypoints?: Coordinates[]
    ): Promise<DirectionsResult | null> => {
      setIsCalculating(true);
      setError(null);

      try {
        // Ensure DirectionsService is initialized
        if (!directionsServiceRef.current) {
          if (window.google?.maps) {
            directionsServiceRef.current = new google.maps.DirectionsService();
          } else {
            throw new Error('Google Maps API henüz yüklenmedi');
          }
        }

        const waypointsList = waypoints?.map((wp) => ({
          location: new google.maps.LatLng(wp.lat, wp.lng),
          stopover: true,
        }));

        const request: google.maps.DirectionsRequest = {
          origin: new google.maps.LatLng(origin.lat, origin.lng),
          destination: new google.maps.LatLng(destination.lat, destination.lng),
          waypoints: waypointsList,
          travelMode: google.maps.TravelMode.DRIVING,
          avoidTolls: false,
          provideRouteAlternatives: false,
          unitSystem: google.maps.UnitSystem.METRIC,
          region: 'TR',
        };

        const result = await directionsServiceRef.current.route(request);
        setDirectionsResult(result);

        if (result.routes.length === 0) {
          throw new Error('Rota bulunamadı');
        }

        const route = result.routes[0];

        // Calculate total distance and duration for all legs
        let totalDistance = 0;
        let totalDuration = 0;
        const allSteps: google.maps.DirectionsStep[] = [];

        route.legs.forEach((legItem: google.maps.DirectionsLeg) => {
          totalDistance += legItem.distance?.value ?? 0;
          totalDuration += legItem.duration?.value ?? 0;
          allSteps.push(...legItem.steps);
        });

        // Check if route has tolls (simplified check based on highway usage)
        const hasTolls = allSteps.some(
          (step) =>
            step.instructions?.toLowerCase().includes('otoyol') ||
            step.instructions?.toLowerCase().includes('highway') ||
            step.instructions?.toLowerCase().includes('o-')
        );

        // Estimate toll cost based on distance on highways (simplified)
        const tollEstimate = hasTolls ? Math.round(totalDistance / 1000 * TOLL_COST_PER_KM * 0.4) : 0;

        // Calculate fuel estimate
        const distanceKm = totalDistance / 1000;
        const fuelLiters = (distanceKm * TRUCK_FUEL_CONSUMPTION) / 100;
        const fuelCost = fuelLiters * FUEL_PRICE_PER_LITER;

        // Format distance text
        const distanceText =
          totalDistance >= 1000
            ? `${(totalDistance / 1000).toFixed(1)} km`
            : `${totalDistance} m`;

        // Format duration text
        const hours = Math.floor(totalDuration / 3600);
        const minutes = Math.floor((totalDuration % 3600) / 60);
        const durationText =
          hours > 0 ? `${hours} sa ${minutes} dk` : `${minutes} dk`;

        return {
          distance: {
            value: totalDistance,
            text: distanceText,
          },
          duration: {
            value: totalDuration,
            text: durationText,
          },
          polyline: route.overview_polyline,
          tollInfo: {
            hasTolls,
            estimatedCost: tollEstimate,
          },
          fuelEstimate: {
            liters: Math.round(fuelLiters),
            cost: Math.round(fuelCost),
          },
          bounds: route.bounds ?? null,
          steps: allSteps,
        };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Rota hesaplanırken bir hata oluştu';
        setError(message);
        console.error('Route calculation error:', err);
        return null;
      } finally {
        setIsCalculating(false);
      }
    },
    []
  );

  return {
    calculateRoute,
    isCalculating,
    error,
    directionsResult,
  };
}
