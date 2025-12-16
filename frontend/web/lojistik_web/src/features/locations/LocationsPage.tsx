import { PageContainer } from '@/components/layout';
import { Card, Badge, Input, EmptyState, Spinner } from '@/components/ui';
import { Search, MapPin, Building2, Anchor, Warehouse } from 'lucide-react';
import { useState } from 'react';
import { useLocations } from '@/hooks';
import { LOCATION_TYPE_LABELS } from '@/utils/constants';
import type { LocationType } from '@/types';

const locationTypeIcons: Record<LocationType, React.ReactNode> = {
  WAREHOUSE: <Warehouse className="w-5 h-5" />,
  CUSTOMER: <Building2 className="w-5 h-5" />,
  DISTRIBUTION_CENTER: <MapPin className="w-5 h-5" />,
  PORT: <Anchor className="w-5 h-5" />,
};

const locationTypeColors: Record<LocationType, string> = {
  WAREHOUSE: 'bg-blue-100 text-blue-600',
  CUSTOMER: 'bg-green-100 text-green-600',
  DISTRIBUTION_CENTER: 'bg-purple-100 text-purple-600',
  PORT: 'bg-cyan-100 text-cyan-600',
};

export function LocationsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { data: locations, isLoading, isError } = useLocations();

  const filteredLocations = locations?.filter((loc) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      loc.name.toLowerCase().includes(query) ||
      loc.code.toLowerCase().includes(query) ||
      loc.city.toLowerCase().includes(query) ||
      loc.address.toLowerCase().includes(query)
    );
  });

  return (
    <PageContainer
      title="Lokasyonlar"
      subtitle="SAP'den senkronize edilen tüm lokasyonlar"
    >
      <Card>
        {/* Search */}
        <div className="mb-6 max-w-md">
          <Input
            type="text"
            placeholder="Lokasyon ara (isim, kod, şehir)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-5 h-5" />}
          />
        </div>

        {/* Locations Grid */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Spinner size="lg" label="Lokasyonlar yükleniyor..." />
          </div>
        ) : isError ? (
          <EmptyState
            icon={<MapPin className="w-12 h-12" />}
            title="Bir hata oluştu"
            description="Lokasyonlar yüklenirken bir hata oluştu."
          />
        ) : filteredLocations && filteredLocations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLocations.map((location) => (
              <div
                key={location.id}
                className="p-4 border border-gray-200 rounded-xl hover:border-primary-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`p-2 rounded-lg ${locationTypeColors[location.type]}`}
                  >
                    {locationTypeIcons[location.type]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {location.name}
                      </h3>
                      <Badge variant="default" size="sm">
                        {location.code}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {location.city}{location.district ? `, ${location.district}` : ''}
                    </p>
                    <p className="text-xs text-gray-400 mt-1 truncate">
                      {location.address}
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <Badge variant="info" size="sm">
                        {LOCATION_TYPE_LABELS[location.type]}
                      </Badge>
                      <span className="text-xs text-gray-400 font-mono">
                        SAP: {location.sapCode}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<MapPin className="w-12 h-12" />}
            title="Lokasyon bulunamadı"
            description="Arama kriterleriyle eşleşen lokasyon yok."
          />
        )}
      </Card>
    </PageContainer>
  );
}
