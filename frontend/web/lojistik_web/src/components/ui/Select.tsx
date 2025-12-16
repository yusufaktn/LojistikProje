import { Fragment, useState } from 'react';
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Transition,
} from '@headlessui/react';
import { Check, ChevronDown, Loader2 } from 'lucide-react';
import { cn } from '@/utils';

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: SelectOption | null;
  onChange: (value: SelectOption | null) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  isLoading?: boolean;
  searchable?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
}

export function Select({
  options,
  value,
  onChange,
  placeholder = 'Seçiniz...',
  label,
  error,
  disabled = false,
  isLoading = false,
  searchable = true,
  leftIcon,
  className,
}: SelectProps) {
  const [query, setQuery] = useState('');

  const filteredOptions =
    query === ''
      ? options
      : options.filter((option) =>
          option.label.toLowerCase().includes(query.toLowerCase())
        );

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <Combobox value={value} onChange={onChange} disabled={disabled}>
        <div className="relative">
          <div className="relative">
            {leftIcon && (
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                {leftIcon}
              </div>
            )}
            <ComboboxInput
              className={cn(
                'w-full rounded-lg border border-gray-300 bg-white py-2 pr-10 text-gray-900',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                'disabled:bg-gray-100 disabled:cursor-not-allowed',
                'transition-colors',
                leftIcon ? 'pl-10' : 'pl-3',
                error && 'border-red-500 focus:ring-red-500'
              )}
              displayValue={(option: SelectOption | null) => option?.label || ''}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={placeholder}
              readOnly={!searchable}
            />
            <ComboboxButton className="absolute inset-y-0 right-0 flex items-center pr-3">
              {isLoading ? (
                <Loader2 className="h-5 w-5 text-gray-400 animate-spin" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </ComboboxButton>
          </div>

          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            afterLeave={() => setQuery('')}
          >
            <ComboboxOptions className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
              {filteredOptions.length === 0 && query !== '' ? (
                <div className="px-4 py-2 text-sm text-gray-500">
                  Sonuç bulunamadı.
                </div>
              ) : (
                filteredOptions.map((option) => (
                  <ComboboxOption
                    key={option.value}
                    value={option}
                    disabled={option.disabled}
                    className={({ active, selected }) =>
                      cn(
                        'relative cursor-pointer select-none py-2 pl-10 pr-4',
                        active && 'bg-primary-50 text-primary-900',
                        selected && 'bg-primary-100',
                        option.disabled && 'opacity-50 cursor-not-allowed'
                      )
                    }
                  >
                    {({ selected }) => (
                      <>
                        <div>
                          <span
                            className={cn(
                              'block truncate',
                              selected ? 'font-semibold' : 'font-normal'
                            )}
                          >
                            {option.label}
                          </span>
                          {option.description && (
                            <span className="block text-xs text-gray-500 truncate">
                              {option.description}
                            </span>
                          )}
                        </div>
                        {selected && (
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-primary-600">
                            <Check className="h-5 w-5" />
                          </span>
                        )}
                      </>
                    )}
                  </ComboboxOption>
                ))
              )}
            </ComboboxOptions>
          </Transition>
        </div>
      </Combobox>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
