// ===== API CONFIGURATION =====
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
export const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

// ===== APP CONFIGURATION =====
export const APP_NAME = 'LogiTech';
export const APP_VERSION = '1.0.0';

// ===== PAGINATION =====
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

// ===== STATUS LABELS =====
export const SHIPMENT_STATUS_LABELS: Record<string, string> = {
  DRAFT: 'Taslak',
  PLANNED: 'Planlandı',
  SENT_TO_SAP: 'SAP\'ye Gönderildi',
  IN_TRANSIT: 'Yolda',
  COMPLETED: 'Tamamlandı',
  CANCELLED: 'İptal Edildi',
};

export const SHIPMENT_STATUS_COLORS: Record<string, string> = {
  DRAFT: 'bg-gray-100 text-gray-800',
  PLANNED: 'bg-blue-100 text-blue-800',
  SENT_TO_SAP: 'bg-green-100 text-green-800',
  IN_TRANSIT: 'bg-yellow-100 text-yellow-800',
  COMPLETED: 'bg-emerald-100 text-emerald-800',
  CANCELLED: 'bg-red-100 text-red-800',
};

export const SAP_SYNC_STATUS_LABELS: Record<string, string> = {
  PENDING: 'Beklemede',
  SYNCED: 'Senkronize',
  FAILED: 'Hata',
  NOT_REQUIRED: 'Gerekli Değil',
};

export const LOCATION_TYPE_LABELS: Record<string, string> = {
  WAREHOUSE: 'Depo',
  CUSTOMER: 'Müşteri',
  DISTRIBUTION_CENTER: 'Dağıtım Merkezi',
  PORT: 'Liman',
};

export const VEHICLE_TYPE_LABELS: Record<string, string> = {
  TRUCK: 'Kamyon',
  VAN: 'Kamyonet',
  TRAILER: 'TIR',
};

// ===== NAVIGATION =====
export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
  { path: '/planning', label: 'Rota Planlama', icon: 'Route' },
  { path: '/history', label: 'Sevkiyat Geçmişi', icon: 'History' },
  { path: '/locations', label: 'Lokasyonlar', icon: 'MapPin' },
  { path: '/settings', label: 'SAP Ayarları', icon: 'Settings' },
] as const;
