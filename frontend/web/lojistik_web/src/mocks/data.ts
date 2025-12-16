import type { Location, Shipment, Route, User } from '@/types';

// ===== MOCK USER =====
export const mockCurrentUser: User = {
  id: 'usr-001',
  email: 'ayse.yilmaz@logitech.com',
  name: 'Ayşe Yılmaz',
  role: 'PLANNER',
  avatar: undefined,
  department: 'Operasyon',
};

// ===== MOCK LOCATIONS =====
export const mockLocations: Location[] = [
  {
    id: 'loc-001',
    code: 'TZL-01',
    name: 'Tuzla Depo',
    type: 'WAREHOUSE',
    city: 'İstanbul',
    district: 'Tuzla',
    address: 'Tuzla OSB Mah. Lojistik Cad. No:15',
    coordinates: { lat: 40.8167, lng: 29.3000 },
    sapCode: 'SAP-WH-TZL01',
    isActive: true,
  },
  {
    id: 'loc-002',
    code: 'ANK-01',
    name: 'Ankara Merkez Depo',
    type: 'DISTRIBUTION_CENTER',
    city: 'Ankara',
    district: 'Sincan',
    address: 'Sincan OSB 3. Cadde No:42',
    coordinates: { lat: 39.9334, lng: 32.8597 },
    sapCode: 'SAP-DC-ANK01',
    isActive: true,
  },
  {
    id: 'loc-003',
    code: 'BLU-01',
    name: 'Bolu Ara Depo',
    type: 'WAREHOUSE',
    city: 'Bolu',
    district: 'Merkez',
    address: 'Karaçayır Mah. Sanayi Sitesi No:8',
    coordinates: { lat: 40.7325, lng: 31.6063 },
    sapCode: 'SAP-WH-BLU01',
    isActive: true,
  },
  {
    id: 'loc-004',
    code: 'IZM-01',
    name: 'İzmir Liman Deposu',
    type: 'PORT',
    city: 'İzmir',
    district: 'Alsancak',
    address: 'Alsancak Liman Bölgesi Blok C',
    coordinates: { lat: 38.4192, lng: 27.1287 },
    sapCode: 'SAP-PT-IZM01',
    isActive: true,
  },
  {
    id: 'loc-005',
    code: 'BRS-01',
    name: 'Bursa Otomotiv Deposu',
    type: 'WAREHOUSE',
    city: 'Bursa',
    district: 'Nilüfer',
    address: 'DOSAB Mah. Otomotiv Bulvarı No:100',
    coordinates: { lat: 40.2327, lng: 28.8822 },
    sapCode: 'SAP-WH-BRS01',
    isActive: true,
  },
  {
    id: 'loc-006',
    code: 'KON-01',
    name: 'Konya Dağıtım Merkezi',
    type: 'DISTRIBUTION_CENTER',
    city: 'Konya',
    district: 'Selçuklu',
    address: 'OSB 2. Kısım Lojistik Parkı',
    coordinates: { lat: 37.8746, lng: 32.4932 },
    sapCode: 'SAP-DC-KON01',
    isActive: true,
  },
  {
    id: 'loc-007',
    code: 'MRS-01',
    name: 'Mersin Limanı',
    type: 'PORT',
    city: 'Mersin',
    district: 'Akdeniz',
    address: 'Uluslararası Liman Tesisleri',
    coordinates: { lat: 36.7919, lng: 34.6415 },
    sapCode: 'SAP-PT-MRS01',
    isActive: true,
  },
  {
    id: 'loc-008',
    code: 'ANT-01',
    name: 'Antalya Turistik Depo',
    type: 'WAREHOUSE',
    city: 'Antalya',
    district: 'Kepez',
    address: 'Antalya OSB Blok D',
    coordinates: { lat: 36.8841, lng: 30.7056 },
    sapCode: 'SAP-WH-ANT01',
    isActive: true,
  },
  {
    id: 'loc-009',
    code: 'ESK-01',
    name: 'Eskişehir Depo',
    type: 'WAREHOUSE',
    city: 'Eskişehir',
    district: 'Odunpazarı',
    address: 'ESO Sanayi Sitesi No:25',
    coordinates: { lat: 39.7767, lng: 30.5206 },
    sapCode: 'SAP-WH-ESK01',
    isActive: true,
  },
  {
    id: 'loc-010',
    code: 'GZT-01',
    name: 'Gaziantep Üretim Tesisi',
    type: 'WAREHOUSE',
    city: 'Gaziantep',
    district: 'Şehitkamil',
    address: 'GOSB 4. Bölge',
    coordinates: { lat: 37.0662, lng: 37.3833 },
    sapCode: 'SAP-WH-GZT01',
    isActive: true,
  },
];

// ===== MOCK ROUTES =====
export const mockRoutes: Route[] = [
  {
    id: 'route-001',
    sapRouteCode: 'RT-34-06',
    origin: mockLocations[0], // Tuzla
    destination: mockLocations[1], // Ankara
    waypoints: [mockLocations[2]], // Bolu
    distance: { value: 450000, text: '450 km' },
    duration: { value: 19800, text: '5s 30dk' },
    tollFees: 245.50,
    fuelEstimate: 890.00,
  },
  {
    id: 'route-002',
    sapRouteCode: 'RT-34-35',
    origin: mockLocations[0], // Tuzla
    destination: mockLocations[3], // İzmir
    waypoints: [mockLocations[4]], // Bursa
    distance: { value: 580000, text: '580 km' },
    duration: { value: 25200, text: '7s' },
    tollFees: 320.00,
    fuelEstimate: 1150.00,
  },
  {
    id: 'route-003',
    sapRouteCode: 'RT-06-42',
    origin: mockLocations[1], // Ankara
    destination: mockLocations[5], // Konya
    waypoints: [],
    distance: { value: 260000, text: '260 km' },
    duration: { value: 10800, text: '3s' },
    tollFees: 85.00,
    fuelEstimate: 520.00,
  },
];

// ===== MOCK SHIPMENTS =====
export const mockShipments: Shipment[] = [
  {
    id: 'shp-001',
    routeCode: 'RT-34-06',
    route: mockRoutes[0],
    status: 'SENT_TO_SAP',
    plannedDate: '2024-12-18',
    createdAt: '2024-12-15T10:30:00Z',
    updatedAt: '2024-12-15T14:45:00Z',
    createdBy: mockCurrentUser,
    sapSyncStatus: 'SYNCED',
    notes: 'Acil sevkiyat',
  },
  {
    id: 'shp-002',
    routeCode: 'RT-34-35',
    route: mockRoutes[1],
    status: 'PLANNED',
    plannedDate: '2024-12-20',
    createdAt: '2024-12-14T09:00:00Z',
    updatedAt: '2024-12-14T09:00:00Z',
    createdBy: mockCurrentUser,
    sapSyncStatus: 'PENDING',
  },
  {
    id: 'shp-003',
    routeCode: 'RT-06-42',
    route: mockRoutes[2],
    status: 'DRAFT',
    plannedDate: '2024-12-22',
    createdAt: '2024-12-13T16:20:00Z',
    updatedAt: '2024-12-13T16:20:00Z',
    createdBy: mockCurrentUser,
    sapSyncStatus: 'NOT_REQUIRED',
  },
  {
    id: 'shp-004',
    routeCode: 'RT-34-06',
    route: mockRoutes[0],
    status: 'COMPLETED',
    plannedDate: '2024-12-10',
    createdAt: '2024-12-08T08:00:00Z',
    updatedAt: '2024-12-10T18:30:00Z',
    createdBy: mockCurrentUser,
    sapSyncStatus: 'SYNCED',
    notes: 'Teslim edildi',
  },
  {
    id: 'shp-005',
    routeCode: 'RT-34-35',
    route: mockRoutes[1],
    status: 'CANCELLED',
    plannedDate: '2024-12-12',
    createdAt: '2024-12-09T11:00:00Z',
    updatedAt: '2024-12-11T09:00:00Z',
    createdBy: mockCurrentUser,
    sapSyncStatus: 'FAILED',
    notes: 'Müşteri iptal etti',
  },
];

// ===== MOCK API DELAY =====
export const mockDelay = (ms: number = 500): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
