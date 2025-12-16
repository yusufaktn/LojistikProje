import { useEffect } from 'react';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { 
  Factory, 
  MapPin, 
  ArrowRightLeft, 
  CalendarDays, 
  Clock,
  Plus,
  Truck,
  Route as RouteIcon,
  Send,
  X,
  GripVertical,
  Banknote,
} from 'lucide-react';
import { Button, Card, Input, Select } from '@/components/ui';
import type { SelectOption } from '@/components/ui';
import { useLocationOptions } from '@/hooks';
import { VEHICLE_TYPE_LABELS } from '@/utils/constants';
import { 
  routeFormSchema, 
  defaultRouteFormValues, 
  type RouteFormValues 
} from '../schemas/routeFormSchema';

interface RouteFormProps {
  onCalculate: (data: RouteFormValues) => void;
  onSave: (data: RouteFormValues) => void;
  isCalculating?: boolean;
  isSaving?: boolean;
  hasResult?: boolean;
  onLocationChange?: (originId: string | null, destinationId: string | null, waypointIds: string[]) => void;
}

export function RouteForm({
  onCalculate,
  onSave,
  isCalculating = false,
  isSaving = false,
  hasResult = false,
  onLocationChange,
}: RouteFormProps) {
  const { options: locationOptions, isLoading: isLoadingLocations } = useLocationOptions();

  const vehicleOptions: SelectOption[] = Object.entries(VEHICLE_TYPE_LABELS).map(
    ([value, label]) => ({ value, label })
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<RouteFormValues>({
    resolver: zodResolver(routeFormSchema),
    defaultValues: defaultRouteFormValues,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'waypointIds' as never, // workaround for string array
  });

  const originId = watch('originId');
  const destinationId = watch('destinationId');
  const waypointIds = watch('waypointIds');

  // Notify parent when locations change (for live map preview)
  useEffect(() => {
    onLocationChange?.(originId || null, destinationId || null, waypointIds || []);
  }, [originId, destinationId, waypointIds, onLocationChange]);

  // Swap origin and destination
  const handleSwap = () => {
    const tempOrigin = originId;
    setValue('originId', destinationId);
    setValue('destinationId', tempOrigin);
  };

  // Add waypoint
  const handleAddWaypoint = () => {
    append('' as never);
  };

  // Remove waypoint
  const handleRemoveWaypoint = (index: number) => {
    remove(index);
  };

  // Update waypoint
  const handleWaypointChange = (index: number, value: string) => {
    const currentWaypoints = [...waypointIds];
    currentWaypoints[index] = value;
    setValue('waypointIds', currentWaypoints);
  };

  const handleCalculateSubmit = handleSubmit((data) => {
    onCalculate(data);
  });

  const handleSaveSubmit = handleSubmit((data) => {
    onSave(data);
  });

  // Filter out already selected locations for waypoints
  const getAvailableWaypointOptions = (currentIndex: number) => {
    const selectedIds = [originId, destinationId, ...waypointIds.filter((_, i) => i !== currentIndex)];
    return locationOptions.filter(opt => !selectedIds.includes(opt.value));
  };

  return (
    <Card padding="lg" className="h-auto">
      <form className="space-y-5">
        {/* Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <div className="p-2 bg-primary-100 rounded-lg">
            <RouteIcon className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Rota Bilgileri</h2>
            <p className="text-sm text-gray-500">Sevkiyat detaylarını girin</p>
          </div>
        </div>

        {/* Origin */}
        <Controller
          name="originId"
          control={control}
          render={({ field }) => (
            <Select
              label="Başlangıç Noktası"
              placeholder="Depo veya lokasyon seçin..."
              options={locationOptions}
              value={locationOptions.find((opt) => opt.value === field.value) || null}
              onChange={(option) => field.onChange(option?.value || '')}
              isLoading={isLoadingLocations}
              leftIcon={<Factory className="w-5 h-5" />}
              error={errors.originId?.message}
            />
          )}
        />

        {/* Waypoints */}
        {fields.length > 0 && (
          <div className="space-y-3 pl-4 border-l-2 border-dashed border-primary-200">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Ara Duraklar ({fields.length})
            </p>
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center gap-2">
                <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0 cursor-grab" />
                <div className="flex-1">
                  <Select
                    placeholder={`${index + 1}. ara durak seçin...`}
                    options={getAvailableWaypointOptions(index)}
                    value={locationOptions.find((opt) => opt.value === waypointIds[index]) || null}
                    onChange={(option) => handleWaypointChange(index, option?.value || '')}
                    isLoading={isLoadingLocations}
                    leftIcon={<MapPin className="w-4 h-4" />}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveWaypoint(index)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                  aria-label="Ara durağı kaldır"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Swap Button */}
        <div className="flex justify-center -my-2">
          <button
            type="button"
            onClick={handleSwap}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label="Başlangıç ve varış noktalarını değiştir"
          >
            <ArrowRightLeft className="w-5 h-5 text-gray-600 rotate-90" />
          </button>
        </div>

        {/* Destination */}
        <Controller
          name="destinationId"
          control={control}
          render={({ field }) => (
            <Select
              label="Varış Noktası"
              placeholder="Hedef lokasyonu seçin..."
              options={locationOptions}
              value={locationOptions.find((opt) => opt.value === field.value) || null}
              onChange={(option) => field.onChange(option?.value || '')}
              isLoading={isLoadingLocations}
              leftIcon={<MapPin className="w-5 h-5" />}
              error={errors.destinationId?.message}
            />
          )}
        />

        {/* Add Waypoint Button */}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          className="text-primary-600 hover:text-primary-700"
          onClick={handleAddWaypoint}
          disabled={fields.length >= 5}
        >
          Ara Durak Ekle {fields.length > 0 && `(${fields.length}/5)`}
        </Button>

        {/* Toll Road Option */}
        <Controller
          name="avoidTolls"
          control={control}
          render={({ field }) => (
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${field.value ? 'bg-green-100' : 'bg-amber-100'}`}>
                  <Banknote className={`w-4 h-4 ${field.value ? 'text-green-600' : 'text-amber-600'}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {field.value ? 'Ücretsiz Güzergah' : 'Ücretli Yol (Otoyol)'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {field.value ? 'Otoyol kullanılmayacak' : 'En hızlı rota için otoyol kullanılacak'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={field.value}
                onClick={() => field.onChange(!field.value)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  field.value ? 'bg-green-500' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    field.value ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          )}
        />

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-4">
          <Controller
            name="plannedDate"
            control={control}
            render={({ field }) => (
              <Input
                type="date"
                label="Tarih"
                leftIcon={<CalendarDays className="w-5 h-5" />}
                error={errors.plannedDate?.message}
                {...field}
              />
            )}
          />

          <Controller
            name="plannedTime"
            control={control}
            render={({ field }) => (
              <Input
                type="time"
                label="Saat"
                leftIcon={<Clock className="w-5 h-5" />}
                error={errors.plannedTime?.message}
                {...field}
              />
            )}
          />
        </div>

        {/* Vehicle Type */}
        <Controller
          name="vehicleType"
          control={control}
          render={({ field }) => (
            <Select
              label="Araç Tipi"
              options={vehicleOptions}
              value={vehicleOptions.find((opt) => opt.value === field.value) || null}
              onChange={(option) => field.onChange(option?.value || 'TRUCK')}
              leftIcon={<Truck className="w-5 h-5" />}
              searchable={false}
            />
          )}
        />

        {/* Notes */}
        <Controller
          name="notes"
          control={control}
          render={({ field }) => (
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notlar (Opsiyonel)
              </label>
              <textarea
                {...field}
                rows={2}
                className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none text-sm"
                placeholder="Ek bilgi veya notlar..."
              />
            </div>
          )}
        />

        {/* Action Buttons */}
        <div className="pt-4 space-y-3 border-t border-gray-100">
          <Button
            type="button"
            variant="primary"
            size="lg"
            className="w-full"
            isLoading={isCalculating}
            onClick={handleCalculateSubmit}
            leftIcon={<RouteIcon className="w-5 h-5" />}
          >
            {isCalculating ? 'Hesaplanıyor...' : 'Rotayı Hesapla'}
          </Button>

          {hasResult && (
            <Button
              type="button"
              variant="secondary"
              size="lg"
              className="w-full"
              isLoading={isSaving}
              onClick={handleSaveSubmit}
              leftIcon={<Send className="w-5 h-5" />}
            >
              {isSaving ? 'Kaydediliyor...' : "Kaydet & SAP'ye Gönder"}
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}
