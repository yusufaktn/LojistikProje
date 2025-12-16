// ===== LOCATION TYPES =====
export interface Location {
  id: string;
  code: string;
  name: string;
  type: LocationType;
  city: string;
  district?: string;
  address: string;
  coordinates: Coordinates;
  sapCode: string;
  isActive: boolean;
}

export type LocationType = 'WAREHOUSE' | 'CUSTOMER' | 'DISTRIBUTION_CENTER' | 'PORT';

export interface Coordinates {
  lat: number;
  lng: number;
}

// ===== ROUTE TYPES =====
export interface Route {
  id: string;
  sapRouteCode: string;
  origin: Location;
  destination: Location;
  waypoints: Location[];
  distance: RouteDistance;
  duration: RouteDuration;
  polyline?: string;
  tollFees?: number;
  fuelEstimate?: number;
}

export interface RouteDistance {
  value: number; // in meters
  text: string; // "450 km"
}

export interface RouteDuration {
  value: number; // in seconds
  text: string; // "5h 30min"
}

export interface RouteCalculationRequest {
  originId: string;
  destinationId: string;
  waypointIds?: string[];
  departureTime?: Date;
  vehicleType?: VehicleType;
}

export interface RouteCalculationResponse {
  route: Route;
  sapMatch: SapRouteMatch | null;
}

export interface SapRouteMatch {
  routeCode: string;
  matched: boolean;
  confidence: number;
}

// ===== CALCULATED ROUTE INFO (from Google Maps) =====
export interface RouteLegInfo {
  distance: { value: number; text: string };
  duration: { value: number; text: string };
  startAddress: string;
  endAddress: string;
}

export interface CalculatedRouteInfo {
  distance: { value: number; text: string };
  duration: { value: number; text: string };
  hasTolls: boolean;
  tollCost: number;
  fuelLiters: number;
  fuelCost: number;
  legs: RouteLegInfo[];
}

export type VehicleType = 'TRUCK' | 'VAN' | 'TRAILER';

// ===== SHIPMENT TYPES =====
export interface Shipment {
  id: string;
  routeCode: string;
  route: Route;
  status: ShipmentStatus;
  plannedDate: string;
  createdAt: string;
  updatedAt: string;
  createdBy: User;
  sapSyncStatus: SapSyncStatus;
  notes?: string;
}

export type ShipmentStatus = 'DRAFT' | 'PLANNED' | 'SENT_TO_SAP' | 'IN_TRANSIT' | 'COMPLETED' | 'CANCELLED';

export type SapSyncStatus = 'PENDING' | 'SYNCED' | 'FAILED' | 'NOT_REQUIRED';

// ===== USER TYPES =====
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  department?: string;
}

export type UserRole = 'ADMIN' | 'PLANNER' | 'VIEWER';

// ===== API TYPES =====
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
}

// ===== FORM TYPES =====
export interface RouteFormData {
  originId: string;
  destinationId: string;
  waypointIds: string[];
  plannedDate: string;
  plannedTime: string;
  vehicleType: VehicleType;
  notes?: string;
}

// ===== UI STATE TYPES =====
export interface SelectOption<T = string> {
  value: T;
  label: string;
  disabled?: boolean;
}

export interface TableColumn<T> {
  id: keyof T | string;
  header: string;
  accessor?: (row: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}
