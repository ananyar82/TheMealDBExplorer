import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MealDetail } from '@/components/meals/MealDetail';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { mealDbApi } from '@/services/mealdb';
import type { Meal } from '@/types';
import { ArrowLeft, Utensils } from 'lucide-react';
import { toast } from 'sonner';

export default function MealDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [meal, setMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadMeal(id);
    }
  }, [id]);

  const loadMeal = async (mealId: string) => {
    setLoading(true);
    try {
      const data = await mealDbApi.getMealById(mealId);
      if (data) {
        setMeal(data);
      } else {
        toast.error('Meal not found');
        navigate('/');
      }
    } catch (error) {
      toast.error('Failed to load meal details');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <header className="bg-card border-b sticky top-0 z-10 card-shadow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/')}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <Utensils className="h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold">TheMealDB Explorer</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Skeleton className="aspect-square w-full bg-muted" />
              <Skeleton className="h-96 w-full bg-muted" />
            </div>
            <Skeleton className="h-64 w-full bg-muted" />
          </div>
        ) : meal ? (
          <>
            <h1 className="text-4xl font-bold mb-6">{meal.strMeal}</h1>
            <MealDetail meal={meal} />
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">Meal not found</p>
          </div>
        )}
      </main>
    </div>
  );
}
