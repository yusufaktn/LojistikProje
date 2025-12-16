import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { routeService } from '@/services';
import type { RouteCalculationRequest, RouteCalculationResponse } from '@/types';
import toast from 'react-hot-toast';

/**
 * Hook for route calculation with Google Maps integration
 */
export function useRouteCalculation() {
  const [result, setResult] = useState<RouteCalculationResponse | null>(null);

  const mutation = useMutation({
    mutationFn: (request: RouteCalculationRequest) => routeService.calculate(request),
    onSuccess: (data) => {
      setResult(data);
      if (data.sapMatch?.matched) {
        toast.success(`SAP Rotası bulundu: ${data.sapMatch.routeCode}`);
      } else {
        toast('Eşleşen SAP rotası bulunamadı', { icon: '⚠️' });
      }
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Rota hesaplanırken hata oluştu');
      setResult(null);
    },
  });

  const calculate = (request: RouteCalculationRequest) => {
    mutation.mutate(request);
  };

  const reset = () => {
    setResult(null);
    mutation.reset();
  };

  return {
    calculate,
    reset,
    result,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
  };
}
