
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '@/components/layout';
import { RouteForm, MapPanel, RouteSummaryCard } from './components';
import { useRouteCalculation, useCreateShipment, useLocations } from '@/hooks';
import { mockCurrentUser } from '@/mocks';
import type { RouteFormValues } from './schemas/routeFormSchema';
import type { Coordinates, CalculatedRouteInfo } from '@/types';

export function PlanningPage() {
  const navigate = useNavigate();
  const { calculate, result, isLoading: isCalculating, reset } = useRouteCalculation();
  const { mutate: createShipment, isPending: isSaving } = useCreateShipment();
  const { data: locations = [] } = useLocations();

  // Track selected locations for live map preview
  const [selectedOriginCoords, setSelectedOriginCoords] = useState<Coordinates | null>(null);
  const [selectedDestinationCoords, setSelectedDestinationCoords] = useState<Coordinates | null>(null);
  const [selectedWaypointCoords, setSelectedWaypointCoords] = useState<Coordinates[]>([]);
  const [avoidTolls, setAvoidTolls] = useState(false);
  const [calculatedRouteInfo, setCalculatedRouteInfo] = useState<CalculatedRouteInfo | null>(null);

  const handleLocationChange = useCallback((
    originId: string | null, 
    destinationId: string | null,
    waypointIds: string[]
  ) => {
    const origin = locations.find(loc => loc.id === originId);
    const destination = locations.find(loc => loc.id === destinationId);
    const waypoints = waypointIds
      .map(id => locations.find(loc => loc.id === id))
      .filter((loc): loc is NonNullable<typeof loc> => loc !== undefined)
      .map(loc => loc.coordinates);
    
    setSelectedOriginCoords(origin?.coordinates ?? null);
    setSelectedDestinationCoords(destination?.coordinates ?? null);
    setSelectedWaypointCoords(waypoints);
  }, [locations]);

  const handleCalculate = (data: RouteFormValues) => {
    setAvoidTolls(data.avoidTolls);
    calculate({
      originId: data.originId,
      destinationId: data.destinationId,
      waypointIds: data.waypointIds,
      departureTime: new Date(`${data.plannedDate}T${data.plannedTime}`),
      vehicleType: data.vehicleType,
    });
  };

  const handleSave = (data: RouteFormValues) => {
    if (!result) return;

    createShipment(
      {
        routeCode: result.sapMatch?.routeCode || result.route.sapRouteCode,
        route: result.route,
        plannedDate: data.plannedDate,
        notes: data.notes,
        createdBy: mockCurrentUser,
      },
      {
        onSuccess: () => {
          reset();
          navigate('/history');
        },
      }
    );
  };

  return (
    <PageContainer
      title="Rota Planlama"
      subtitle="Yeni sevkiyat rotası oluştur ve SAP ile senkronize et"
      fullWidth
    >
      {/* Desktop: Side by side, Mobile: Stacked */}
      <div className="flex flex-col lg:flex-row gap-6 min-h-[calc(100vh-180px)]">
        {/* Left Panel - Form & Summary */}
        <div className="w-full lg:w-[420px] xl:w-[480px] flex-shrink-0 space-y-6 order-2 lg:order-1">
          <RouteForm
            onCalculate={handleCalculate}
            onSave={handleSave}
            isCalculating={isCalculating}
            isSaving={isSaving}
            hasResult={!!result}
            onLocationChange={handleLocationChange}
          />

          {/* Route Summary (shown after calculation) */}
          {result && (
            <RouteSummaryCard result={result} calculatedInfo={calculatedRouteInfo} />
          )}
        </div>

        {/* Right Panel - Map */}
        <div className="flex-1 min-h-[400px] lg:min-h-0 order-1 lg:order-2">
          <MapPanel 
            result={result} 
            isLoading={isCalculating}
            originCoords={selectedOriginCoords}
            destinationCoords={selectedDestinationCoords}
            waypointCoords={selectedWaypointCoords}
            avoidTolls={avoidTolls}
            onRouteInfoChange={setCalculatedRouteInfo}
          />
        </div>
      </div>
    </PageContainer>
  );
}
