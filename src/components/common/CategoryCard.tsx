import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { isCategoryLive, type CategoryData } from '@/lib/categoryData';
import { toast } from 'sonner';

interface CategoryCardProps {
  category: CategoryData;
  onClick?: () => void;
  className?: string;
}

export default function CategoryCard({ category, onClick, className }: CategoryCardProps) {
  const Icon = category.icon;
  const isLive = isCategoryLive(category.value);

  const handleClick = () => {
    if (!isLive) {
      toast.info(`${category.label} is coming soon! Currently Academic, Personal, Tech & Creative are live.`);
      return;
    }
    onClick?.();
  };

  return (
    <Card
      onClick={handleClick}
      aria-disabled={!isLive}
      className={cn(
        'group relative overflow-hidden border-3 flex flex-row sm:flex-col h-auto sm:h-full p-0 gap-0 transition-all duration-300',
        isLive
          ? 'cursor-pointer hover:scale-[1.02] sm:hover:scale-110 hover:shadow-2xl border-border hover:border-primary/40 bg-white'
          : 'cursor-not-allowed opacity-45 grayscale bg-slate-100/80 border-slate-200/80 shadow-none',
        className
      )}
    >
      {/* Image Background with Enhanced Sharpness */}
      <div className="relative w-32 sm:w-full h-auto sm:h-48 overflow-hidden flex-shrink-0">
        <img
          src={category.image}
          alt={category.label}
          className={cn(
            'w-full h-full object-cover transition-transform duration-300',
            isLive
              ? 'group-hover:scale-110 brightness-105 contrast-110 saturate-110'
              : 'opacity-70'
          )}
          style={{ imageRendering: 'crisp-edges' }}
        />
        {/* Stronger Gradient Overlay */}
        <div 
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent sm:block hidden"
        />
        
        {/* Enhanced Icon Badge with Stronger Shadow */}
        <div 
          className={cn(
            'absolute top-2 right-2 sm:top-3 sm:right-3 w-8 h-8 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-2xl border-2 border-white/30 transition-transform duration-300',
            isLive && 'group-hover:scale-125 group-hover:rotate-12'
          )}
          style={{ backgroundColor: isLive ? category.color : '#94a3b8' }}
        >
          <Icon className="w-4 h-4 sm:w-7 sm:h-7 text-white drop-shadow-lg" strokeWidth={2.5} />
        </div>
      </div>

      {/* Enhanced Content with Better Contrast */}
      <div className={cn(
        'p-4 sm:p-5 flex-1 flex flex-col justify-center min-w-0',
        isLive ? 'bg-white' : 'bg-slate-50/90'
      )}>
        <h3 className={cn(
          'font-bold text-lg sm:text-xl drop-shadow-sm mb-1 flex items-center gap-2 transition-colors',
          isLive ? 'text-foreground group-hover:text-primary' : 'text-slate-500'
        )}>
          {category.label}
          {isLive ? (
            <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full animate-pulse uppercase tracking-wider font-black shadow-sm">
              Live
            </span>
          ) : (
            <span className="bg-slate-300 text-slate-600 text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-bold">
              Soon
            </span>
          )}
        </h3>
        <p className={cn(
          'text-sm font-medium leading-relaxed',
          isLive ? 'text-muted-foreground' : 'text-slate-400'
        )}>
          {category.description}
        </p>
      </div>

      {isLive && (
        <>
          {/* Stronger Hover Effect Border */}
          <div 
            className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border-2 sm:block hidden"
            style={{ 
              borderColor: `${category.color}60`,
              boxShadow: `inset 0 0 0 2px ${category.color}40, 0 0 20px ${category.color}30` 
            }}
          />
          
          {/* Shine Effect on Hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </div>
        </>
      )}
    </Card>
  );
}
