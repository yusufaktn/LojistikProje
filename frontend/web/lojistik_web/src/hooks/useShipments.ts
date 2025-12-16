import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { shipmentService } from '@/services';
import type { Shipment } from '@/types';
import toast from 'react-hot-toast';

// Query keys for caching
export const shipmentKeys = {
  all: ['shipments'] as const,
  list: (page: number, pageSize: number) => ['shipments', 'list', page, pageSize] as const,
  detail: (id: string) => ['shipments', id] as const,
};

/**
 * Hook to fetch paginated shipments
 */
export function useShipments(page = 1, pageSize = 10) {
  return useQuery({
    queryKey: shipmentKeys.list(page, pageSize),
    queryFn: () => shipmentService.getAll(page, pageSize),
    staleTime: 30 * 1000, // 30 seconds
  });
}

/**
 * Hook to fetch a single shipment by ID
 */
export function useShipment(id: string) {
  return useQuery({
    queryKey: shipmentKeys.detail(id),
    queryFn: () => shipmentService.getById(id),
    enabled: !!id,
  });
}

/**
 * Hook to create a new shipment
 */
export function useCreateShipment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Shipment>) => shipmentService.create(data),
    onSuccess: (response) => {
      // Invalidate shipments list to refetch
      queryClient.invalidateQueries({ queryKey: shipmentKeys.all });
      toast.success(response.message || 'Sevkiyat başarıyla oluşturuldu');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Sevkiyat oluşturulurken hata oluştu');
    },
  });
}

/**
 * Hook to send shipment to SAP
 */
export function useSendToSap() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => shipmentService.sendToSap(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: shipmentKeys.all });
      toast.success(response.message || 'SAP\'ye başarıyla gönderildi');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'SAP\'ye gönderilirken hata oluştu');
    },
  });
}

/**
 * Hook to delete a shipment
 */
export function useDeleteShipment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => shipmentService.delete(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: shipmentKeys.all });
      toast.success(response.message || 'Sevkiyat başarıyla silindi');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Sevkiyat silinirken hata oluştu');
    },
  });
}
