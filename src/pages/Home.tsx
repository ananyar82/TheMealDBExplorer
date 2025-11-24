import { useState, useEffect } from 'react';
import { SearchBar } from '@/components/meals/SearchBar';
import { CategoryFilter } from '@/components/meals/CategoryFilter';
import { MealGrid } from '@/components/meals/MealGrid';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { mealDbApi } from '@/services/mealdb';
import type { Meal, Category } from '@/types';
import { Utensils, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [meals, setMeals] = useState<Meal[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    loadCategories();
    loadInitialMeals();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await mealDbApi.getAllCategories();
      setCategories(data);
    } catch (error) {
      toast.error('Failed to load categories');
    }
  };

  const loadInitialMeals = async () => {
    setLoading(true);
    try {
      const data = await mealDbApi.searchMealsByName('');
      setMeals(data.slice(0, 12));
    } catch (error) {
      toast.error('Failed to load meals');
    } finally {
      setLoading(false);
      setInitialLoad(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadInitialMeals();
      return;
    }

    setLoading(true);
    setSelectedCategory('');
    try {
      const data = await mealDbApi.searchMealsByName(searchQuery);
      setMeals(data || []);
    } catch (error) {
      toast.error('Failed to search meals');
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCategorySelect = async (category: string) => {
    setSelectedCategory(category);
    setSearchQuery('');
    
    if (!category) {
      loadInitialMeals();
      return;
    }

    setLoading(true);
    try {
      const data = await mealDbApi.filterByCategory(category);
      setMeals(data);
    } catch (error) {
      toast.error('Failed to load category meals');
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRandomMeal = async () => {
    setLoading(true);
    setSearchQuery('');
    setSelectedCategory('');
    try {
      const meal = await mealDbApi.getRandomMeal();
      if (meal) {
        setMeals([meal]);
      }
    } catch (error) {
      toast.error('Failed to get random meal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <header className="bg-card border-b sticky top-0 z-10 card-shadow">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Utensils className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">TheMealDB Explorer</h1>
          </div>
          
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="flex-1 w-full">
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  onSearch={handleSearch}
                />
              </div>
              <Button
                onClick={handleRandomMeal}
                className="gap-2 whitespace-nowrap"
                variant="default"
              >
                <Sparkles className="h-4 w-4" />
                I'm Feeling Hungry
              </Button>
            </div>

            {categories.length > 0 && (
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategorySelect}
              />
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square w-full bg-muted" />
                <Skeleton className="h-4 w-3/4 bg-muted" />
                <Skeleton className="h-4 w-1/2 bg-muted" />
              </div>
            ))}
          </div>
        ) : (
          <MealGrid meals={meals} />
        )}
      </main>
    </div>
  );
}
