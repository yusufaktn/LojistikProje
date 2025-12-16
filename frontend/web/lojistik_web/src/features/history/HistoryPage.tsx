import { useState } from 'react';
import { PageContainer } from '@/components/layout';
import { 
  Card, 
  Button, 
  Input, 
  EmptyState,
  Spinner,
} from '@/components/ui';
import { StatusBadge } from '@/components/ui/Badge';
import { 
  Search, 
  Filter, 
  Eye, 
  Send, 
  Trash2,
  FileText,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useShipments, useSendToSap, useDeleteShipment } from '@/hooks';
import { SHIPMENT_STATUS_LABELS, SAP_SYNC_STATUS_LABELS } from '@/utils/constants';
import { formatDate } from '@/utils/formatters';

export function HistoryPage() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const pageSize = 10;

  const { data, isLoading, isError } = useShipments(page, pageSize);
  const { mutate: sendToSap, isPending: isSending } = useSendToSap();
  const { mutate: deleteShipment, isPending: isDeleting } = useDeleteShipment();

  const handleSendToSap = (id: string) => {
    sendToSap(id);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bu sevkiyatı silmek istediğinizden emin misiniz?')) {
      deleteShipment(id);
    }
  };

  // Filter shipments based on search
  const filteredShipments = data?.items.filter((shipment) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      shipment.routeCode.toLowerCase().includes(query) ||
      shipment.route.origin.city.toLowerCase().includes(query) ||
      shipment.route.destination.city.toLowerCase().includes(query)
    );
  });

  return (
    <PageContainer
      title="Sevkiyat Geçmişi"
      subtitle="Tüm sevkiyatlarınızı görüntüleyin ve yönetin"
    >
      <Card>
        {/* Header Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Input
              type="text"
              placeholder="Rota kodu veya şehir ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-5 h-5" />}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="outline" leftIcon={<Filter className="w-4 h-4" />}>
              Filtrele
            </Button>
            <Button variant="outline" leftIcon={<ArrowUpDown className="w-4 h-4" />}>
              Sırala
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Spinner size="lg" label="Yükleniyor..." />
            </div>
          ) : isError ? (
            <EmptyState
              icon={<FileText className="w-12 h-12" />}
              title="Bir hata oluştu"
              description="Sevkiyatlar yüklenirken bir hata oluştu. Lütfen tekrar deneyin."
            />
          ) : filteredShipments && filteredShipments.length > 0 ? (
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                    Tarih
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                    Rota Kodu
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                    Güzergah
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                    Mesafe
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                    Durum
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                    SAP
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">
                    İşlemler
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredShipments.map((shipment) => (
                  <tr
                    key={shipment.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-4 text-sm text-gray-900">
                      {formatDate(shipment.plannedDate)}
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-mono text-sm font-medium text-primary-600">
                        {shipment.routeCode}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm">
                        <p className="font-medium text-gray-900">
                          {shipment.route.origin.city} → {shipment.route.destination.city}
                        </p>
                        <p className="text-gray-500 text-xs">
                          {shipment.route.origin.name} → {shipment.route.destination.name}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">
                      {shipment.route.distance.text}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        status={shipment.status}
                        labels={SHIPMENT_STATUS_LABELS}
                      />
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        status={shipment.sapSyncStatus}
                        labels={SAP_SYNC_STATUS_LABELS}
                      />
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Detay"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {shipment.status === 'DRAFT' || shipment.status === 'PLANNED' ? (
                          <button
                            type="button"
                            className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                            title="SAP'ye Gönder"
                            onClick={() => handleSendToSap(shipment.id)}
                            disabled={isSending}
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        ) : null}
                        <button
                          type="button"
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                          title="Sil"
                          onClick={() => handleDelete(shipment.id)}
                          disabled={isDeleting}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <EmptyState
              icon={<FileText className="w-12 h-12" />}
              title="Sevkiyat bulunamadı"
              description="Henüz bir sevkiyat kaydı bulunmuyor veya arama kriterleriyle eşleşen sonuç yok."
            />
          )}
        </div>

        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100">
            <p className="text-sm text-gray-600">
              Toplam {data.total} kayıt, Sayfa {page} / {data.totalPages}
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                leftIcon={<ChevronLeft className="w-4 h-4" />}
              >
                Önceki
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                disabled={page === data.totalPages}
                rightIcon={<ChevronRight className="w-4 h-4" />}
              >
                Sonraki
              </Button>
            </div>
          </div>
        )}
      </Card>
    </PageContainer>
  );
}
