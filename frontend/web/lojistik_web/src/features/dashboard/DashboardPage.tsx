import { PageContainer } from '@/components/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { 
  Route, 
  Truck, 
  Package, 
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { useShipments } from '@/hooks';
import { SHIPMENT_STATUS_LABELS } from '@/utils/constants';
import { formatDate } from '@/utils/formatters';
import { Link } from 'react-router-dom';
import { StatusBadge } from '@/components/ui/Badge';

export function DashboardPage() {
  const { data: shipmentsData, isLoading } = useShipments(1, 5);

  // Calculate stats
  const stats = [
    {
      title: 'Toplam Sevkiyat',
      value: shipmentsData?.total || 0,
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      title: 'Aktif Rotalar',
      value: 3,
      icon: Route,
      color: 'bg-green-500',
    },
    {
      title: 'Yoldaki Araçlar',
      value: 2,
      icon: Truck,
      color: 'bg-yellow-500',
    },
    {
      title: 'Bu Ay Tamamlanan',
      value: 15,
      icon: TrendingUp,
      color: 'bg-purple-500',
    },
  ];

  return (
    <PageContainer 
      title="Dashboard" 
      subtitle="Lojistik operasyonlarınıza genel bakış"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title} hover>
            <CardContent className="pt-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions + Recent Shipments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Hızlı İşlemler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Link
                to="/planning"
                className="flex items-center justify-between p-4 rounded-xl bg-primary-50 hover:bg-primary-100 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary-900 rounded-lg">
                    <Route className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-medium text-primary-900">
                    Yeni Rota Planla
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-primary-600 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/history"
                className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-600 rounded-lg">
                    <Package className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-medium text-gray-700">
                    Sevkiyat Geçmişi
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-500 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Shipments */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Son Sevkiyatlar</CardTitle>
              <Link
                to="/history"
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                Tümünü Gör
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="animate-pulse space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-16 bg-gray-100 rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {shipmentsData?.items.slice(0, 4).map((shipment) => (
                  <div
                    key={shipment.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-sm">
                        <p className="font-medium text-gray-900">
                          {shipment.route.origin.city} → {shipment.route.destination.city}
                        </p>
                        <p className="text-gray-500">
                          {shipment.routeCode} • {formatDate(shipment.plannedDate)}
                        </p>
                      </div>
                    </div>
                    <StatusBadge 
                      status={shipment.status} 
                      labels={SHIPMENT_STATUS_LABELS} 
                    />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
