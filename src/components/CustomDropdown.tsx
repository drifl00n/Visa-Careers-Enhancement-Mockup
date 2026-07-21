import React, { useState, useRef, useEffect, useMemo } from 'react';

interface CustomDropdownProps {
  label: string;
  id: string;
  options: string[];
  selected: string | string[]; // string for single, string[] for multi
  onChange: (value: any) => void;
  required?: boolean;
  multiple?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
}

export default function CustomDropdown({
  label,
  id,
  options,
  selected,
  onChange,
  required = false,
  multiple = false,
  placeholder = '-- Select --',
  searchPlaceholder = 'Search options...',
}: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const filteredOptions = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return options;
    return options.filter((opt) => opt.toLowerCase().includes(query));
  }, [options, searchQuery]);

  const displayValue = useMemo(() => {
    if (multiple) {
      const arr = selected as string[];
      if (arr.length === 0) return placeholder;
      if (arr.length <= 2) return arr.join(', ');
      return `${arr.length} selected`;
    } else {
      return (selected as string) || placeholder;
    }
  }, [selected, multiple, placeholder]);

  const handleToggleOption = (option: string) => {
    if (multiple) {
      const arr = [...(selected as string[])];
      const index = arr.indexOf(option);
      if (index > -1) {
        arr.splice(index, 1);
      } else {
        arr.push(option);
      }
      onChange(arr);
    } else {
      onChange(option);
      setIsOpen(false);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(multiple ? [] : '');
  };

  const isSelected = (option: string) => {
    if (multiple) {
      return (selected as string[]).includes(option);
    }
    return selected === option;
  };

  return (
    <div className="flex flex-col gap-1.5 w-full relative" ref={containerRef} id={`custom-dropdown-wrapper-${id}`}>
      <label className="text-xs text-visa-blue font-bold flex items-center gap-0.5">
        {label}
        {required && <span className="text-red-500 font-extrabold" aria-hidden="true">*</span>}
      </label>

      {/* Selector Button */}
      <div
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) setSearchQuery('');
        }}
        className={`w-full bg-surface-neutral border p-3 text-xs rounded flex justify-between items-center cursor-pointer transition-all ${
          isOpen ? 'border-visa-blue ring-1 ring-visa-blue bg-white' : 'border-border-subtle hover:border-visa-blue'
        } ${multiple && (selected as string[]).length > 0 ? 'font-medium text-visa-blue' : (selected ? 'text-visa-blue font-medium' : 'text-text-secondary')}`}
        id={`dropdown-trigger-${id}`}
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        tabIndex={0}
      >
        <span className="truncate">{displayValue}</span>
        <div className="flex items-center gap-1 shrink-0">
          {((multiple && (selected as string[]).length > 0) || (!multiple && selected)) && (
            <button
              type="button"
              onClick={handleClear}
              className="text-text-secondary hover:text-red-500 p-0.5 rounded cursor-pointer"
              title="Clear selection"
            >
              <span className="material-symbols-outlined text-[14px]">close</span>
            </button>
          )}
          <span className="material-symbols-outlined text-base text-text-secondary">
            {isOpen ? 'expand_less' : 'expand_more'}
          </span>
        </div>
      </div>

      {/* Dropdown Options List */}
      {isOpen && (
        <div className="absolute top-[102%] left-0 w-full bg-white border border-border-subtle rounded-lg shadow-lg z-50 p-3 flex flex-col gap-2 max-h-72 animate-fade-in">
          {/* Search Field */}
          <div className="relative shrink-0">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 pointer-events-none">
              <span className="material-symbols-outlined text-text-secondary text-base">search</span>
            </span>
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-7 py-2 bg-surface-neutral border border-border-subtle rounded text-xs focus:outline-hidden focus:ring-1 focus:ring-visa-blue focus:border-visa-blue"
              onClick={(e) => e.stopPropagation()}
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-2 text-text-secondary hover:text-visa-blue cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            )}
          </div>

          {/* Options Container */}
          <div className="overflow-y-auto flex-grow space-y-1.5 pr-1 scrollbar-thin">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => {
                const checked = isSelected(option);
                return (
                  <div
                    key={option}
                    onClick={() => handleToggleOption(option)}
                    className={`flex items-center gap-2.5 p-2 rounded text-xs cursor-pointer select-none transition-all ${
                      checked
                        ? 'bg-visa-blue/5 text-visa-blue font-bold'
                        : 'text-text-secondary hover:bg-surface-neutral hover:text-visa-blue'
                    }`}
                  >
                    {multiple ? (
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {}} // handled by wrapper click
                        className="rounded border-border-subtle text-visa-blue focus:ring-visa-blue cursor-pointer shrink-0"
                      />
                    ) : (
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${checked ? 'bg-visa-blue' : 'bg-transparent'}`}></span>
                    )}
                    <span className="truncate">{option}</span>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-4 text-xs text-text-secondary">
                No matching options found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
