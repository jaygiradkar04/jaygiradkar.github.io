import { useState, useEffect } from 'react';
import { cn } from '@/utils/cn';

interface MultipleChoiceProps {
  options: string[];
  value?: string;
  onChange: (value: string) => void;
}

export function MultipleChoice({ options, value, onChange }: MultipleChoiceProps) {
  const [selected, setSelected] = useState<string | undefined>(value);

  useEffect(() => {
    setSelected(value);
  }, [value]);

  const handleSelect = (option: string) => {
    setSelected(option);
    onChange(option);
  };

  return (
    <div className="space-y-3">
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => handleSelect(option)}
          className={cn(
            'w-full text-left px-5 py-4 rounded-lg border-2 transition-all duration-200',
            'hover:border-primary-300 hover:bg-primary-50',
            selected === option
              ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200'
              : 'border-gray-200 bg-white'
          )}
        >
          <div className="flex items-center">
            <div
              className={cn(
                'w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center transition-all',
                selected === option
                  ? 'border-primary-500 bg-primary-500'
                  : 'border-gray-300'
              )}
            >
              {selected === option && (
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>
            <span className={cn(
              'text-base',
              selected === option ? 'text-primary-900 font-medium' : 'text-gray-700'
            )}>
              {option}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}