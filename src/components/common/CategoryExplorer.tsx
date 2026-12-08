import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { categoryData, isCategoryLive } from '@/lib/categoryData';
import { toast } from 'sonner';

export default function CategoryExplorer() {
  const navigate = useNavigate();
  // Default to the first live category (Academic)
  const [selectedCategoryValue, setSelectedCategoryValue] = useState(categoryData[0].value);
  const [showAll, setShowAll] = useState(false);

  const handleCategoryChange = (value: string, label: string) => {
    if (!isCategoryLive(value)) {
      toast.info(`${label} is coming soon! Currently Academic, Personal, Tech & Creative are live.`);
      return;
    }
    setSelectedCategoryValue(value);
    setShowAll(false); // Reset on category change
  };

  const selectedCategory = categoryData.find(cat => cat.value === selectedCategoryValue) || categoryData[0];
  
  const itemsToShow = showAll ? selectedCategory.subcategories : selectedCategory.subcategories.slice(0, 6);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      
      {/* Horizontal Scrollable Category Selector (Tabs) */}
      <div className="relative mb-8">
        <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-4 snap-x">
          {categoryData.map((category) => {
            const isSelected = category.value === selectedCategoryValue;
            const isLive = isCategoryLive(category.value);
            const Icon = category.icon;
            
            return (
              <button
                key={category.value}
                onClick={() => handleCategoryChange(category.value, category.label)}
                aria-disabled={!isLive}
                className={`flex flex-col items-center justify-center min-w-[80px] sm:min-w-[100px] py-3 px-2 snap-center transition-all duration-300 relative group
                  ${!isLive
                    ? 'opacity-40 grayscale cursor-not-allowed text-slate-400'
                    : isSelected
                      ? 'text-green-600 cursor-pointer'
                      : 'text-slate-500 hover:text-slate-800 cursor-pointer'
                  }`}
              >
                {/* Icon Background Blob */}
                <div 
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-3xl flex items-center justify-center mb-2 transition-all duration-300 relative
                    ${!isLive
                      ? 'bg-slate-200/70'
                      : isSelected
                        ? 'bg-green-100/80 scale-110 shadow-sm'
                        : 'bg-transparent group-hover:bg-slate-100'
                    }`}
                  style={isSelected ? {} : { borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}
                >
                  <Icon 
                    className={`w-6 h-6 sm:w-7 sm:h-7 transition-all duration-300 ${
                      !isLive
                        ? 'text-slate-400'
                        : isSelected
                          ? 'text-green-600 drop-shadow-sm'
                          : 'text-slate-500 group-hover:text-slate-800'
                    }`} 
                    strokeWidth={isSelected ? 2.5 : 2}
                  />
                  {isLive ? (
                    <div className="absolute -top-1 -right-1 bg-red-500 text-[8px] font-black text-white px-1.5 py-0.5 rounded-full uppercase tracking-tighter animate-pulse shadow-sm border border-white z-20">
                      Live
                    </div>
                  ) : (
                    <div className="absolute -top-1 -right-1 bg-slate-300 text-[7px] font-bold text-slate-600 px-1.5 py-0.5 rounded-full uppercase tracking-tighter border border-white z-20">
                      Soon
                    </div>
                  )}
                </div>
                
                {/* Category Text */}
                <span className={`text-xs sm:text-sm font-semibold text-center whitespace-nowrap ${isSelected ? 'font-bold' : ''}`}>
                  {category.label}
                </span>

                {/* Active Indicator Underline */}
                {isSelected && isLive && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-green-500 rounded-t-full" />
                )}
              </button>
            );
          })}
        </div>
        
        {/* Subtle bottom border for the tabs area */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-slate-200 -z-10" />
      </div>

      {/* Sub-services Horizontal Chips */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6 max-w-4xl mx-auto">
        {itemsToShow.map((sub, idx) => (
          <button
            key={idx}
            onClick={() => navigate('/signup')}
            className="flex-shrink-0 flex items-center justify-center text-center px-5 sm:px-6 py-2.5 sm:py-3 bg-gray-50 border border-gray-200 rounded-full text-sm sm:text-base font-medium text-slate-700 hover:bg-green-50 hover:border-green-200 hover:text-green-700 hover:shadow-md transition-all duration-200 shadow-sm touch-manipulation"
          >
            {sub.label}
          </button>
        ))}
        
        {/* See More Button */}
        {!showAll && selectedCategory.subcategories.length > 6 && (
          <button
            onClick={() => setShowAll(true)}
            className="flex-shrink-0 flex items-center justify-center text-center px-5 sm:px-6 py-2.5 sm:py-3 bg-green-50 border border-green-200 rounded-full text-sm sm:text-base font-bold text-green-700 hover:bg-green-100 hover:shadow-md transition-all duration-200 shadow-sm touch-manipulation"
          >
            See More
          </button>
        )}
      </div>
      
    </div>
  );
}
