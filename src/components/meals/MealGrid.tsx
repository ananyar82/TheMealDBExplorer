import { MealCard } from './MealCard';
import type { Meal } from '@/types';

interface MealGridProps {
  meals: Meal[];
}

export function MealGrid({ meals }: MealGridProps) {
  if (meals.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No meals found. Try a different search!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {meals.map((meal) => (
        <MealCard key={meal.idMeal} meal={meal} />
      ))}
    </div>
  );
}
