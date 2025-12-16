import { z } from 'zod';

export const routeFormSchema = z.object({
  originId: z.string().min(1, 'Başlangıç noktası seçiniz'),
  destinationId: z.string().min(1, 'Varış noktası seçiniz'),
  waypointIds: z.array(z.string()),
  plannedDate: z.string().min(1, 'Tarih seçiniz'),
  plannedTime: z.string().min(1, 'Saat seçiniz'),
  vehicleType: z.enum(['TRUCK', 'VAN', 'TRAILER']),
  avoidTolls: z.boolean(),
  notes: z.string().optional(),
});

export type RouteFormValues = z.infer<typeof routeFormSchema>;

export const defaultRouteFormValues: RouteFormValues = {
  originId: '',
  destinationId: '',
  waypointIds: [],
  plannedDate: new Date().toISOString().split('T')[0],
  plannedTime: '09:00',
  vehicleType: 'TRUCK',
  avoidTolls: false,
  notes: '',
};
