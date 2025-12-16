/// <reference types="google.maps" />
import { useEffect, useState, useCallback } from 'react';
import { Map, useMap, useMapsLibrary } from '@vis.gl/react-google-maps';
import { Card } from '@/components/ui';
import { Navigation, Clock, Fuel, Banknote, MapPin, Flag, Circle } from 'lucide-react';
import type { RouteCalculationResponse, Coordinates, CalculatedRouteInfo, RouteLegInfo } from '@/types';
import { cn, formatCurrency } from '@/utils';

interface MapPanelProps {
  result?: RouteCalculationResponse | null;
  isLoading?: boolean;
  className?: string;
  originCoords?: Coordinates | null;
  destinationCoords?: Coordinates | null;
  waypointCoords?: Coordinates[];
  avoidTolls?: boolean;
  onRouteInfoChange?: (info: CalculatedRouteInfo | null) => void;
}

// Türkiye merkezi koordinatları
const TURKEY_CENTER = { lat: 39.0, lng: 35.0 };
const DEFAULT_ZOOM = 6;

// Fuel & toll estimation constants
const TRUCK_FUEL_CONSUMPTION = 32; // L/100km
const FUEL_PRICE_PER_LITER = 43; // TL
const TOLL_COST_PER_KM = 1.2; // TL (for highways)

// Use types from @/types
type LegInfo = RouteLegInfo;
type RouteInfo = CalculatedRouteInfo;

function DirectionsRenderer({ 
  origin, 
  destination,
  waypoints,
  avoidTolls,
  onRouteCalculated,
}: { 
  origin: Coordinates; 
  destination: Coordinates;
  waypoints?: Coordinates[];
  avoidTolls?: boolean;
  onRouteCalculated: (info: RouteInfo) => void;
}) {
  const map = useMap();
  const routesLibrary = useMapsLibrary('routes');
  const [directionsService, setDirectionsService] = useState<google.maps.DirectionsService | null>(null);
  const [directionsRenderer, setDirectionsRenderer] = useState<google.maps.DirectionsRenderer | null>(null);

  // Initialize services
  useEffect(() => {
    if (!routesLibrary || !map) return;

    const service = new routesLibrary.DirectionsService();
    const renderer = new routesLibrary.DirectionsRenderer({
      map,
      suppressMarkers: false,
      polylineOptions: {
        strokeColor: '#1E3A8A',
        strokeWeight: 5,
        strokeOpacity: 0.8,
      },
      markerOptions: {
        zIndex: 100,
      },
    });

    setDirectionsService(service);
    setDirectionsRenderer(renderer);

    return () => {
      renderer.setMap(null);
    };
  }, [routesLibrary, map]);

  // Calculate route when origin/destination/waypoints changes
  useEffect(() => {
    if (!directionsService || !directionsRenderer || !origin || !destination) return;

    // Build waypoints array for Google Maps
    const googleWaypoints = waypoints?.map((wp) => ({
      location: new google.maps.LatLng(wp.lat, wp.lng),
      stopover: true,
    })) || [];

    directionsService.route(
      {
        origin: new google.maps.LatLng(origin.lat, origin.lng),
        destination: new google.maps.LatLng(destination.lat, destination.lng),
        waypoints: googleWaypoints,
        optimizeWaypoints: false,
        travelMode: google.maps.TravelMode.DRIVING,
        unitSystem: google.maps.UnitSystem.METRIC,
        region: 'TR',
        avoidTolls: avoidTolls ?? false,
      },
      (result: google.maps.DirectionsResult | null, status: google.maps.DirectionsStatus) => {
        if (status === google.maps.DirectionsStatus.OK && result) {
          directionsRenderer.setDirections(result);

          // Calculate route info
          const route = result.routes[0];
          let totalDistance = 0;
          let totalDuration = 0;
          let hasTolls = false;
          const legs: LegInfo[] = [];

          route.legs.forEach((leg: google.maps.DirectionsLeg) => {
            const legDistance = leg.distance?.value ?? 0;
            const legDuration = leg.duration?.value ?? 0;
            
            totalDistance += legDistance;
            totalDuration += legDuration;

            // Format leg info
            const legDistanceKm = legDistance / 1000;
            const legDistanceText = legDistanceKm >= 1 
              ? `${legDistanceKm.toFixed(1)} km` 
              : `${legDistance} m`;

            const legHours = Math.floor(legDuration / 3600);
            const legMinutes = Math.floor((legDuration % 3600) / 60);
            const legDurationText = legHours > 0 
              ? `${legHours} sa ${legMinutes} dk` 
              : `${legMinutes} dk`;

            legs.push({
              distance: { value: legDistance, text: legDistanceText },
              duration: { value: legDuration, text: legDurationText },
              startAddress: leg.start_address ?? '',
              endAddress: leg.end_address ?? '',
            });

            // Check for toll roads
            leg.steps.forEach((step: google.maps.DirectionsStep) => {
              const instructions = step.instructions?.toLowerCase() ?? '';
              if (
                instructions.includes('otoyol') ||
                instructions.includes('o-1') ||
                instructions.includes('o-2') ||
                instructions.includes('o-3') ||
                instructions.includes('o-4') ||
                instructions.includes('o-5') ||
                instructions.includes('o-6') ||
                instructions.includes('o-7')
              ) {
                hasTolls = true;
              }
            });
          });

          // Calculate estimates
          const distanceKm = totalDistance / 1000;
          const fuelLiters = (distanceKm * TRUCK_FUEL_CONSUMPTION) / 100;
          const fuelCost = fuelLiters * FUEL_PRICE_PER_LITER;
          const tollCost = hasTolls ? Math.round(distanceKm * TOLL_COST_PER_KM * 0.4) : 0;

          // Format text
          const distanceText = distanceKm >= 1 
            ? `${distanceKm.toFixed(1)} km` 
            : `${totalDistance} m`;

          const hours = Math.floor(totalDuration / 3600);
          const minutes = Math.floor((totalDuration % 3600) / 60);
          const durationText = hours > 0 
            ? `${hours} sa ${minutes} dk` 
            : `${minutes} dk`;

          onRouteCalculated({
            distance: { value: totalDistance, text: distanceText },
            duration: { value: totalDuration, text: durationText },
            hasTolls,
            tollCost,
            fuelLiters: Math.round(fuelLiters),
            fuelCost: Math.round(fuelCost),
            legs,
          });

          // Fit bounds
          if (route.bounds) {
            map?.fitBounds(route.bounds, { top: 60, right: 60, bottom: 60, left: 60 });
          }
        }
      }
    );
  }, [directionsService, directionsRenderer, origin, destination, waypoints, avoidTolls, map, onRouteCalculated]);

  return null;
}

export function MapPanel({ 
  result, 
  isLoading = false, 
  className,
  originCoords,
  destinationCoords,
  waypointCoords = [],
  avoidTolls = false,
  onRouteInfoChange,
}: MapPanelProps) {
  const [routeInfo, setRouteInfo] = useState<RouteInfo | null>(null);
  
  const hasValidCoords = originCoords && destinationCoords;
  const hasRoute = hasValidCoords || !!result?.route;

  const handleRouteCalculated = useCallback((info: RouteInfo) => {
    setRouteInfo(info);
    onRouteInfoChange?.(info);
  }, [onRouteInfoChange]);

  // Get coordinates from result if not provided directly
  const origin = originCoords ?? result?.route?.origin?.coordinates;
  const destination = destinationCoords ?? result?.route?.destination?.coordinates;

  return (
    <Card padding="none" className={cn('relative overflow-hidden h-full min-h-[350px] lg:min-h-[500px] flex flex-col', className)}>
      {/* Map Container */}
      <div className="flex-1 relative">
        <Map
          defaultCenter={TURKEY_CENTER}
          defaultZoom={DEFAULT_ZOOM}
          mapId="logistics-route-map"
          gestureHandling="greedy"
          disableDefaultUI={false}
          zoomControl={true}
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl={true}
          className="w-full h-full"
        >
          {origin && destination && (
            <DirectionsRenderer
              origin={origin}
              destination={destination}
              waypoints={waypointCoords}
              avoidTolls={avoidTolls}
              onRouteCalculated={handleRouteCalculated}
            />
          )}
        </Map>

        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-10">
            <div className="text-center">
              <div className="animate-spin w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full mx-auto mb-4" />
              <p className="text-gray-600 font-medium">Rota hesaplanıyor...</p>
            </div>
          </div>
        )}

        {/* Empty State - No Route */}
        {!hasRoute && !isLoading && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center p-6 bg-white/90 backdrop-blur rounded-xl shadow-lg">
              <Navigation className="w-12 h-12 text-primary-400 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-gray-700 mb-1">
                Rota Seçin
              </h3>
              <p className="text-sm text-gray-500 max-w-[200px]">
                Başlangıç ve varış noktalarını seçin
              </p>
            </div>
          </div>
        )}

        {/* Live Traffic Indicator */}
        <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-white rounded-full shadow-md z-10">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
          </span>
          <span className="text-xs text-gray-700 font-medium">Canlı Trafik</span>
        </div>
      </div>

      {/* Route Info Panel - Only show when route is calculated */}
      {routeInfo && hasRoute && (
        <div className="bg-gradient-to-r from-primary-900 to-primary-800 text-white p-3 lg:p-4">
          {/* Leg Details - Show when there are waypoints */}
          {routeInfo.legs.length > 1 && (
            <div className="mb-3 pb-3 border-b border-white/10">
              <p className="text-[10px] text-white/60 uppercase tracking-wide mb-2">
                Duraklar Arası Mesafe
              </p>
              <div className="space-y-1.5">
                {routeInfo.legs.map((leg, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs">
                    <div className="flex items-center gap-1.5 flex-1 min-w-0">
                      {index === 0 ? (
                        <MapPin className="w-3 h-3 text-blue-300 flex-shrink-0" />
                      ) : (
                        <Circle className="w-2.5 h-2.5 text-amber-300 flex-shrink-0" />
                      )}
                      <span className="truncate text-white/80">
                        {leg.startAddress.split(',')[0]}
                      </span>
                      <span className="text-white/40 mx-1">→</span>
                      {index === routeInfo.legs.length - 1 ? (
                        <Flag className="w-3 h-3 text-amber-300 flex-shrink-0" />
                      ) : (
                        <Circle className="w-2.5 h-2.5 text-amber-300 flex-shrink-0" />
                      )}
                      <span className="truncate text-white/80">
                        {leg.endAddress.split(',')[0]}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="px-1.5 py-0.5 bg-white/10 rounded text-[10px]">
                        {leg.distance.text}
                      </span>
                      <span className="px-1.5 py-0.5 bg-white/10 rounded text-[10px]">
                        {leg.duration.text}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Total Route Info */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {/* Total Distance */}
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-white/10 rounded-lg">
                <Navigation className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-white/60 uppercase tracking-wide">
                  {routeInfo.legs.length > 1 ? 'Toplam Mesafe' : 'Mesafe'}
                </p>
                <p className="text-sm lg:text-base font-semibold">{routeInfo.distance.text}</p>
              </div>
            </div>

            {/* Total Duration */}
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-white/10 rounded-lg">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-white/60 uppercase tracking-wide">
                  {routeInfo.legs.length > 1 ? 'Toplam Süre' : 'Süre'}
                </p>
                <p className="text-sm lg:text-base font-semibold">{routeInfo.duration.text}</p>
              </div>
            </div>

            {/* Fuel Estimate */}
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-white/10 rounded-lg">
                <Fuel className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-white/60 uppercase tracking-wide">Yakıt</p>
                <p className="text-sm lg:text-base font-semibold">
                  {routeInfo.fuelLiters} L
                  <span className="text-xs text-white/70 ml-1">
                    (~{formatCurrency(routeInfo.fuelCost)})
                  </span>
                </p>
              </div>
            </div>

            {/* Toll Info */}
            <div className="flex items-center gap-2">
              <div className={cn(
                'p-1.5 rounded-lg',
                routeInfo.hasTolls ? 'bg-amber-500/20' : 'bg-green-500/20'
              )}>
                <Banknote className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-white/60 uppercase tracking-wide">Geçiş Ücreti</p>
                <p className="text-sm lg:text-base font-semibold">
                  {routeInfo.hasTolls ? (
                    <>
                      ~{formatCurrency(routeInfo.tollCost)}
                      <span className="text-[10px] text-amber-300 ml-1">(Otoyol)</span>
                    </>
                  ) : (
                    <span className="text-green-300">Ücretsiz Güzergah</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Route Points Summary */}
          {result?.route && (
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-white/80">
              <MapPin className="w-3.5 h-3.5 text-blue-300" />
              <span>{result.route.origin.name}</span>
              {result.route.waypoints && result.route.waypoints.length > 0 && (
                <>
                  <span className="text-white/40">→</span>
                  <span className="text-amber-200">
                    {result.route.waypoints.length} ara durak
                  </span>
                </>
              )}
              <span className="text-white/40">→</span>
              <Flag className="w-3.5 h-3.5 text-amber-300" />
              <span>{result.route.destination.name}</span>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
