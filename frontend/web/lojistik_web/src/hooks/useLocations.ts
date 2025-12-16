import { useQuery } from '@tanstack/react-query';
import { locationService } from '@/services';
import type { Location } from '@/types';
import type { SelectOption } from '@/components/ui';

// Query keys for caching
export const locationKeys = {
  all: ['locations'] as const,
  detail: (id: string) => ['locations', id] as const,
  search: (query: string) => ['locations', 'search', query] as const,
};

/**
 * Hook to fetch all locations
 */
export function useLocations() {
  return useQuery({
    queryKey: locationKeys.all,
    queryFn: locationService.getAll,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Hook to fetch a single location by ID
 */
export function useLocation(id: string) {
  return useQuery({
    queryKey: locationKeys.detail(id),
    queryFn: () => locationService.getById(id),
    enabled: !!id,
  });
}

/**
 * Hook to search locations
 */
export function useLocationSearch(query: string) {
  return useQuery({
    queryKey: locationKeys.search(query),
    queryFn: () => locationService.search(query),
    enabled: query.length >= 2,
  });
}

/**
 * Transform locations to SelectOption format
 */
export function locationToSelectOption(location: Location): SelectOption {
  return {
    value: location.id,
    label: `${location.city} - ${location.name} (${location.code})`,
    description: location.address,
  };
}

/**
 * Hook to get locations as select options
 */
export function useLocationOptions() {
  const { data: locations, ...rest } = useLocations();

  const options: SelectOption[] = locations?.map(locationToSelectOption) || [];

  return {
    options,
    ...rest,
  };
}
