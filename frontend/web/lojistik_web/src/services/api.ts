import type { 
  Location, 
  Shipment, 
  RouteCalculationRequest, 
  RouteCalculationResponse,
  ApiResponse,
  PaginatedResponse 
} from '@/types';
import { 
  mockLocations, 
  mockShipments, 
  mockRoutes, 
  mockDelay 
} from '@/mocks';

// NOTE: These services use mock data for now.
// Replace with actual API calls when backend is ready.

// ===== LOCATION SERVICE =====
export const locationService = {
  async getAll(): Promise<Location[]> {
    await mockDelay(300);
    return mockLocations.filter(loc => loc.isActive);
  },

  async getById(id: string): Promise<Location | null> {
    await mockDelay(200);
    return mockLocations.find(loc => loc.id === id) || null;
  },

  async search(query: string): Promise<Location[]> {
    await mockDelay(300);
    const lowerQuery = query.toLowerCase();
    return mockLocations.filter(
      loc =>
        loc.name.toLowerCase().includes(lowerQuery) ||
        loc.code.toLowerCase().includes(lowerQuery) ||
        loc.city.toLowerCase().includes(lowerQuery)
    );
  },
};

// ===== ROUTE SERVICE =====
export const routeService = {
  async calculate(request: RouteCalculationRequest): Promise<RouteCalculationResponse> {
    await mockDelay(1500); // Simulate Google Maps API call

    const origin = mockLocations.find(loc => loc.id === request.originId);
    const destination = mockLocations.find(loc => loc.id === request.destinationId);

    if (!origin || !destination) {
      throw new Error('Invalid origin or destination');
    }

    // Find matching mock route or generate a synthetic one
    const existingRoute = mockRoutes.find(
      r => r.origin.id === request.originId && r.destination.id === request.destinationId
    );

    if (existingRoute) {
      return {
        route: existingRoute,
        sapMatch: {
          routeCode: existingRoute.sapRouteCode,
          matched: true,
          confidence: 0.95,
        },
      };
    }

    // Generate synthetic route
    const distance = Math.floor(Math.random() * 500 + 100) * 1000; // 100-600 km
    const duration = Math.floor(distance / 80000) * 3600; // ~80 km/h average

    return {
      route: {
        id: `route-${Date.now()}`,
        sapRouteCode: `RT-${origin.code.slice(0, 2)}-${destination.code.slice(0, 2)}`,
        origin,
        destination,
        waypoints: [],
        distance: { value: distance, text: `${(distance / 1000).toFixed(0)} km` },
        duration: { 
          value: duration, 
          text: `${Math.floor(duration / 3600)}s ${Math.floor((duration % 3600) / 60)}dk` 
        },
        tollFees: Math.floor(distance / 1000) * 0.5,
        fuelEstimate: Math.floor(distance / 1000) * 2,
      },
      sapMatch: {
        routeCode: `RT-NEW-${Date.now().toString().slice(-4)}`,
        matched: false,
        confidence: 0,
      },
    };
  },
};

// ===== SHIPMENT SERVICE =====
export const shipmentService = {
  async getAll(page = 1, pageSize = 10): Promise<PaginatedResponse<Shipment>> {
    await mockDelay(400);
    
    const start = (page - 1) * pageSize;
    const items = mockShipments.slice(start, start + pageSize);
    
    return {
      items,
      total: mockShipments.length,
      page,
      pageSize,
      totalPages: Math.ceil(mockShipments.length / pageSize),
    };
  },

  async getById(id: string): Promise<Shipment | null> {
    await mockDelay(200);
    return mockShipments.find(shp => shp.id === id) || null;
  },

  async create(data: Partial<Shipment>): Promise<ApiResponse<Shipment>> {
    await mockDelay(800);

    const newShipment: Shipment = {
      id: `shp-${Date.now()}`,
      routeCode: data.routeCode || 'RT-NEW',
      route: data.route || mockRoutes[0],
      status: 'DRAFT',
      plannedDate: data.plannedDate || new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: data.createdBy || mockShipments[0].createdBy,
      sapSyncStatus: 'PENDING',
      notes: data.notes,
    };

    // In real implementation, this would be added to the database
    mockShipments.unshift(newShipment);

    return {
      data: newShipment,
      success: true,
      message: 'Sevkiyat başarıyla oluşturuldu',
      timestamp: new Date().toISOString(),
    };
  },

  async sendToSap(id: string): Promise<ApiResponse<Shipment>> {
    await mockDelay(1000);

    const shipment = mockShipments.find(shp => shp.id === id);
    if (!shipment) {
      throw new Error('Shipment not found');
    }

    shipment.status = 'SENT_TO_SAP';
    shipment.sapSyncStatus = 'SYNCED';
    shipment.updatedAt = new Date().toISOString();

    return {
      data: shipment,
      success: true,
      message: 'Sevkiyat SAP\'ye başarıyla gönderildi',
      timestamp: new Date().toISOString(),
    };
  },

  async delete(id: string): Promise<ApiResponse<null>> {
    await mockDelay(500);

    const index = mockShipments.findIndex(shp => shp.id === id);
    if (index === -1) {
      throw new Error('Shipment not found');
    }

    mockShipments.splice(index, 1);

    return {
      data: null,
      success: true,
      message: 'Sevkiyat başarıyla silindi',
      timestamp: new Date().toISOString(),
    };
  },
};
