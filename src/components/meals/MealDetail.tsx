import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import type { Meal, Ingredient } from '@/types';
import { Youtube } from 'lucide-react';

interface MealDetailProps {
  meal: Meal;
}

export function MealDetail({ meal }: MealDetailProps) {
  const getIngredients = (): Ingredient[] => {
    const ingredients: Ingredient[] = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}` as keyof Meal];
      const measure = meal[`strMeasure${i}` as keyof Meal];
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient as string,
          measure: (measure as string) || ''
        });
      }
    }
    return ingredients;
  };

  const getYoutubeEmbedUrl = (url?: string): string | null => {
    if (!url) return null;
    const videoId = url.split('v=')[1];
    if (!videoId) return null;
    const ampersandPosition = videoId.indexOf('&');
    const cleanVideoId = ampersandPosition !== -1 ? videoId.substring(0, ampersandPosition) : videoId;
    return `https://www.youtube.com/embed/${cleanVideoId}`;
  };

  const ingredients = getIngredients();
  const youtubeEmbedUrl = getYoutubeEmbedUrl(meal.strYoutube);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full rounded-lg card-shadow"
          />
          
          <div className="flex gap-2 flex-wrap">
            {meal.strCategory && (
              <Badge variant="secondary" className="text-sm">
                {meal.strCategory}
              </Badge>
            )}
            {meal.strArea && (
              <Badge variant="outline" className="text-sm">
                {meal.strArea}
              </Badge>
            )}
            {meal.strTags?.split(',').map((tag) => (
              <Badge key={tag.trim()} variant="outline" className="text-sm">
                {tag.trim()}
              </Badge>
            ))}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Ingredients</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {ingredients.map((item, index) => (
                <li key={index} className="flex justify-between items-center">
                  <span className="font-medium">{item.ingredient}</span>
                  <span className="text-muted-foreground">{item.measure}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Instructions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none">
            {meal.strInstructions?.split('\n').map((paragraph, index) => (
              paragraph.trim() && <p key={index} className="mb-4">{paragraph}</p>
            ))}
          </div>
        </CardContent>
      </Card>

      {youtubeEmbedUrl && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Youtube className="h-5 w-5" />
              Video Tutorial
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video">
              <iframe
                src={youtubeEmbedUrl}
                title={meal.strMeal}
                className="w-full h-full rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
