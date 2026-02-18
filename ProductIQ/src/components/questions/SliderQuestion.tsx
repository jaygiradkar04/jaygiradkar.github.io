import { useState, useEffect } from 'react';

interface SliderQuestionProps {
  min: number;
  max: number;
  value?: number;
  onChange: (value: number) => void;
}

export function SliderQuestion({ min, max, value, onChange }: SliderQuestionProps) {
  const [currentValue, setCurrentValue] = useState<number>(value ?? Math.floor((min + max) / 2));

  useEffect(() => {
    if (value !== undefined) {
      setCurrentValue(value);
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value, 10);
    setCurrentValue(newValue);
    onChange(newValue);
  };

  const percentage = ((currentValue - min) / (max - min)) * 100;

  const getLabel = (val: number) => {
    if (val <= 2) return 'Not confident';
    if (val <= 4) return 'Slightly confident';
    if (val <= 6) return 'Moderately confident';
    if (val <= 8) return 'Very confident';
    return 'Extremely confident';
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <span className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
          {currentValue}
        </span>
        <span className="text-2xl text-gray-400 ml-1">/ {max}</span>
      </div>

      <div className="relative pt-2">
        <input
          type="range"
          min={min}
          max={max}
          value={currentValue}
          onChange={handleChange}
          className="w-full h-3 bg-gray-200 rounded-full appearance-none cursor-pointer slider-thumb"
          style={{
            background: `linear-gradient(to right, rgb(99, 102, 241) 0%, rgb(168, 85, 247) ${percentage}%, rgb(229, 231, 235) ${percentage}%, rgb(229, 231, 235) 100%)`,
          }}
        />
        <div className="flex justify-between text-sm text-gray-500 mt-2">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>

      <div className="text-center">
        <span className="inline-block px-4 py-2 bg-secondary-100 text-secondary-800 rounded-full text-sm font-medium">
          {getLabel(currentValue)}
        </span>
      </div>

      <style>{`
        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #a855f7);
          cursor: pointer;
          border: 4px solid white;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          transition: transform 0.2s;
        }

        input[type='range']::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }

        input[type='range']::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #a855f7);
          cursor: pointer;
          border: 4px solid white;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
      `}</style>
    </div>
  );
}