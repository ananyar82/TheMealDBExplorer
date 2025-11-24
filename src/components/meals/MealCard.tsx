import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Meal } from '@/types';
import { useNavigate } from 'react-router-dom';

interface MealCardProps {
  meal: Meal;
}

export function MealCard({ meal }: MealCardProps) {
  const navigate = useNavigate();

  return (
    <Card 
      className="overflow-hidden cursor-pointer card-shadow card-hover"
      onClick={() => navigate(`/meal/${meal.idMeal}`)}
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{meal.strMeal}</h3>
        <div className="flex gap-2 flex-wrap">
          {meal.strCategory && (
            <Badge variant="secondary" className="text-xs">
              {meal.strCategory}
            </Badge>
          )}
          {meal.strArea && (
            <Badge variant="outline" className="text-xs">
              {meal.strArea}
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
