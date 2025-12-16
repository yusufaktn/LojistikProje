import { Card, Badge } from '@/components/ui';
import { 
  Navigation, 
  Clock, 
  Fuel, 
  Wallet,
  CheckCircle,
  AlertTriangle,
  MapPin,
  ArrowDown,
  Flag,
} from 'lucide-react';
import type { RouteCalculationResponse, CalculatedRouteInfo } from '@/types';
import { cn, formatCurrency } from '@/utils';

interface RouteSummaryCardProps {
  result: RouteCalculationResponse;
  calculatedInfo?: CalculatedRouteInfo | null;
  className?: string;
}

export function RouteSummaryCard({ result, calculatedInfo, className }: RouteSummaryCardProps) {
  const { route, sapMatch } = result;

  // Use calculated info from Google Maps if available, otherwise fall back to route data
  const distance = calculatedInfo?.distance.text ?? route.distance.text;
  const duration = calculatedInfo?.duration.text ?? route.duration.text;
  const fuelCost = calculatedInfo?.fuelCost ?? route.fuelEstimate ?? 0;
  const fuelLiters = calculatedInfo?.fuelLiters ?? 0;
  const tollCost = calculatedInfo?.tollCost ?? route.tollFees ?? 0;
  const hasTolls = calculatedInfo?.hasTolls ?? (route.tollFees ? route.tollFees > 0 : false);
  const legs = calculatedInfo?.legs ?? [];

  const stats = [
    {
      label: 'Toplam Mesafe',
      value: distance,
      icon: Navigation,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
    },
    {
      label: 'Tahmini Süre',
      value: duration,
      icon: Clock,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
    },
    {
      label: 'Yakıt Tahmini',
      value: fuelLiters > 0 ? `${fuelLiters} L` : '-',
      subValue: fuelCost > 0 ? formatCurrency(fuelCost) : undefined,
      icon: Fuel,
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/20',
    },
    {
      label: 'Otoyol Ücreti',
      value: hasTolls ? formatCurrency(tollCost) : 'Ücretsiz',
      icon: Wallet,
      color: hasTolls ? 'text-amber-400' : 'text-green-400',
      bgColor: hasTolls ? 'bg-amber-500/20' : 'bg-green-500/20',
    },
  ];

  // Build route points array (origin + waypoints + destination)
  const routePoints = [
    { name: route.origin.name, city: route.origin.city, type: 'origin' as const },
    ...route.waypoints.map((wp, idx) => ({ 
      name: wp.name, 
      city: wp.city, 
      type: 'waypoint' as const,
      legInfo: legs[idx],
    })),
    { 
      name: route.destination.name, 
      city: route.destination.city, 
      type: 'destination' as const,
      legInfo: legs[legs.length - 1],
    },
  ];

  return (
    <Card padding="md" className={cn('bg-slate-800 text-white', className)}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-base font-semibold">Rota Özeti</h3>
          {sapMatch?.matched ? (
            <Badge variant="success" size="sm">
              <CheckCircle className="w-3 h-3 mr-1" />
              SAP Eşleşti
            </Badge>
          ) : (
            <Badge variant="warning" size="sm">
              <AlertTriangle className="w-3 h-3 mr-1" />
              Yeni Rota
            </Badge>
          )}
        </div>

        {/* Route Points with Leg Details */}
        <div className="p-3 bg-white/10 rounded-lg">
          <p className="text-xs text-white/60 mb-2 uppercase tracking-wide">Güzergah Detayı</p>
          <div className="space-y-0">
            {routePoints.map((point, idx) => (
              <div key={`${point.type}-${idx}`}>
                {/* Point */}
                <div className="flex items-start gap-2">
                  <div className={cn(
                    'mt-0.5 p-1 rounded-full',
                    point.type === 'origin' ? 'bg-blue-500' :
                    point.type === 'destination' ? 'bg-amber-500' : 'bg-purple-500'
                  )}>
                    {point.type === 'origin' ? (
                      <MapPin className="w-3 h-3 text-white" />
                    ) : point.type === 'destination' ? (
                      <Flag className="w-3 h-3 text-white" />
                    ) : (
                      <span className="w-3 h-3 flex items-center justify-center text-[10px] font-bold text-white">
                        {idx}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{point.name}</p>
                    <p className="text-xs text-white/60">{point.city}</p>
                  </div>
                </div>

                {/* Leg info between points (not after destination) */}
                {idx < routePoints.length - 1 && (
                  <div className="flex items-center gap-2 ml-3 my-1.5">
                    <div className="flex flex-col items-center">
                      <div className="w-0.5 h-2 bg-white/30" />
                      <ArrowDown className="w-3 h-3 text-white/40" />
                      <div className="w-0.5 h-2 bg-white/30" />
                    </div>
                    {legs[idx] && (
                      <div className="flex items-center gap-2 text-xs text-white/70 bg-white/5 rounded px-2 py-0.5">
                        <span>{legs[idx].distance.text}</span>
                        <span className="text-white/30">•</span>
                        <span>{legs[idx].duration.text}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-2">
          {stats.map((stat) => (
            <div key={stat.label} className="p-2.5 bg-white/5 rounded-lg">
              <div className="flex items-center gap-1.5 mb-0.5">
                <div className={cn('p-1 rounded', stat.bgColor)}>
                  <stat.icon className={cn('w-3 h-3', stat.color)} />
                </div>
                <span className="text-[11px] text-white/60">{stat.label}</span>
              </div>
              <p className="text-base font-semibold">{stat.value}</p>
              {stat.subValue && (
                <p className="text-xs text-white/50">{stat.subValue}</p>
              )}
            </div>
          ))}
        </div>

        {/* Total Cost Summary */}
        {(fuelCost > 0 || tollCost > 0) && (
          <div className="p-3 bg-gradient-to-r from-primary-600/30 to-secondary-600/30 rounded-lg border border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/80">Toplam Tahmini Maliyet</span>
              <span className="text-xl font-bold text-secondary-400">
                {formatCurrency(fuelCost + tollCost)}
              </span>
            </div>
            <p className="text-xs text-white/50 mt-1">
              Yakıt: {formatCurrency(fuelCost)} + Geçiş: {formatCurrency(tollCost)}
            </p>
          </div>
        )}

        {/* SAP Route Code */}
        {sapMatch && (
          <div className="p-3 bg-white/10 rounded-lg border border-white/20">
            <p className="text-xs text-white/70 mb-1">SAP Rota Kodu</p>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <p className="text-xl font-mono font-bold text-secondary-400">
                {sapMatch.routeCode}
              </p>
              {sapMatch.matched && (
                <span className="text-xs text-green-400">
                  %{Math.round(sapMatch.confidence * 100)} eşleşme
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
