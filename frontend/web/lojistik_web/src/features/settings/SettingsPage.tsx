import { PageContainer } from '@/components/layout';
import { Card, CardHeader, CardTitle, CardContent, Input, Button, Badge } from '@/components/ui';
import { Settings, Server, Key, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

export function SettingsPage() {
  // Mock SAP connection status
  const sapStatus = {
    connected: true,
    lastSync: '16.12.2024 14:30',
    endpoint: 'https://sap.company.com/api/v1',
  };

  return (
    <PageContainer
      title="SAP Ayarları"
      subtitle="SAP entegrasyon ayarlarını yönetin"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Connection Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-5 h-5" />
              Bağlantı Durumu
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  {sapStatus.connected ? (
                    <div className="p-2 bg-green-100 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                  ) : (
                    <div className="p-2 bg-red-100 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-gray-900">SAP Sunucusu</p>
                    <p className="text-sm text-gray-500">{sapStatus.endpoint}</p>
                  </div>
                </div>
                <Badge variant={sapStatus.connected ? 'success' : 'danger'}>
                  {sapStatus.connected ? 'Bağlı' : 'Bağlantı Yok'}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700">Son Senkronizasyon</p>
                  <p className="text-sm text-gray-500">{sapStatus.lastSync}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<RefreshCw className="w-4 h-4" />}
                >
                  Şimdi Senkronize Et
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* API Configuration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="w-5 h-5" />
              API Yapılandırması
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Input
                label="SAP Endpoint URL"
                type="url"
                placeholder="https://sap.company.com/api/v1"
                defaultValue={sapStatus.endpoint}
              />

              <Input
                label="API Anahtarı"
                type="password"
                placeholder="••••••••••••••••"
                defaultValue="sk_live_xxxxxxxxxxxxx"
              />

              <Input
                label="Şirket Kodu"
                type="text"
                placeholder="1000"
                defaultValue="1000"
              />

              <div className="pt-4 border-t border-gray-100">
                <Button variant="primary">
                  Ayarları Kaydet
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Google Maps Configuration */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Google Maps API
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Input
                  label="Google Maps API Key"
                  type="password"
                  placeholder="AIzaSy..."
                  hint="Google Cloud Console'dan alınan API anahtarı"
                />

                <div className="flex items-center gap-3 p-4 bg-yellow-50 rounded-xl">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                  <div className="text-sm">
                    <p className="font-medium text-yellow-800">
                      API Anahtarı Yapılandırılmadı
                    </p>
                    <p className="text-yellow-700">
                      Harita özelliklerini kullanmak için geçerli bir API anahtarı girin.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Aktif Servisler
                  </label>
                  <div className="space-y-2">
                    {[
                      { name: 'Directions API', enabled: true },
                      { name: 'Distance Matrix API', enabled: true },
                      { name: 'Geocoding API', enabled: false },
                      { name: 'Places API', enabled: false },
                    ].map((service) => (
                      <div
                        key={service.name}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <span className="text-sm text-gray-700">{service.name}</span>
                        <Badge
                          variant={service.enabled ? 'success' : 'default'}
                          size="sm"
                        >
                          {service.enabled ? 'Aktif' : 'Pasif'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
