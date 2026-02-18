import { useState, useEffect } from 'react';
import { cn } from '@/utils/cn';
import { GripVertical } from 'lucide-react';

interface DragDropProps {
  options: string[];
  value?: string[];
  onChange: (value: string[]) => void;
}

interface DragItem {
  id: number;
  text: string;
}

export function DragDrop({ options, value, onChange }: DragDropProps) {
  const [items, setItems] = useState<DragItem[]>(() => {
    if (value && value.length > 0) {
      return value.map((text, index) => ({ id: index, text }));
    }
    return options.map((text, index) => ({ id: index, text }));
  });
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);

  // Initialize on mount or when options change
  useEffect(() => {
    if (options.length > 0 && items.length === 0) {
      const initialItems = options.map((text, index) => ({ id: index, text }));
      setItems(initialItems);
      onChange(initialItems.map(item => item.text));
    }
  }, [options]);

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex) return;
    
    const newItems = [...items];
    const [movedItem] = newItems.splice(fromIndex, 1);
    newItems.splice(toIndex, 0, movedItem);
    setItems(newItems);
    
    // Notify parent immediately
    onChange(newItems.map(item => item.text));
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();

    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    moveItem(draggedIndex, dropIndex);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent, index: number) => {
    setTouchStartY(e.touches[0].clientY);
    setDraggedIndex(index);
  };

  const handleTouchMove = (e: React.TouchEvent, index: number) => {
    if (touchStartY === null || draggedIndex === null) return;
    
    const currentY = e.touches[0].clientY;
    const diff = currentY - touchStartY;
    
    // Determine if we should swap
    if (Math.abs(diff) > 60) {
      const direction = diff > 0 ? 1 : -1;
      const newIndex = draggedIndex + direction;
      
      if (newIndex >= 0 && newIndex < items.length) {
        moveItem(draggedIndex, newIndex);
        setDraggedIndex(newIndex);
        setTouchStartY(currentY);
      }
    }
  };

  const handleTouchEnd = () => {
    setTouchStartY(null);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  // Mobile: Arrow buttons for reordering
  const handleMoveUp = (index: number) => {
    if (index > 0) {
      moveItem(index, index - 1);
    }
  };

  const handleMoveDown = (index: number) => {
    if (index < items.length - 1) {
      moveItem(index, index + 1);
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-500 mb-4">
        Drag and drop to rank the items in order of importance (most important at top)
      </p>
      {items.map((item, index) => (
        <div
          key={item.id}
          draggable
          onDragStart={(e) => handleDragStart(e, index)}
          onDragOver={(e) => handleDragOver(e, index)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, index)}
          onDragEnd={handleDragEnd}
          onTouchStart={(e) => handleTouchStart(e, index)}
          onTouchMove={(e) => handleTouchMove(e, index)}
          onTouchEnd={handleTouchEnd}
          className={cn(
            'flex items-center px-3 py-3 md:px-4 md:py-3 rounded-lg border-2 bg-white transition-all duration-200 cursor-grab active:cursor-grabbing touch-none',
            draggedIndex === index
              ? 'opacity-50 border-primary-300 scale-105'
              : 'border-gray-200 hover:border-primary-200 hover:shadow-md',
            dragOverIndex === index && draggedIndex !== index
              ? 'border-primary-400 bg-primary-50'
              : ''
          )}
        >
          <div className="flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full bg-secondary-100 text-secondary-700 text-xs md:text-sm font-bold mr-2 md:mr-3 flex-shrink-0">
            {index + 1}
          </div>
          <GripVertical className="w-4 h-4 md:w-5 md:h-5 text-gray-400 mr-2 md:mr-3 flex-shrink-0 hidden md:block" />
          <span className="text-sm md:text-base text-gray-700 flex-1">{item.text}</span>
          
          {/* Mobile controls */}
          <div className="flex flex-col gap-1 ml-2 md:hidden">
            <button
              type="button"
              onClick={() => handleMoveUp(index)}
              disabled={index === 0}
              className={cn(
                'p-1 rounded',
                index === 0 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'
              )}
              aria-label="Move up"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleMoveDown(index)}
              disabled={index === items.length - 1}
              className={cn(
                'p-1 rounded',
                index === items.length - 1 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'
              )}
              aria-label="Move down"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}