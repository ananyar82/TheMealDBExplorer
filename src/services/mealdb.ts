import axios from 'axios';
import type { Meal, Category } from '@/types';

const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000;

function getCachedData<T>(key: string): T | null {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data as T;
  }
  cache.delete(key);
  return null;
}

function setCachedData(key: string, data: unknown): void {
  cache.set(key, { data, timestamp: Date.now() });
  if (cache.size > 100) {
    const firstKey = cache.keys().next().value;
    if (firstKey) cache.delete(firstKey);
  }
}

export const mealDbApi = {
  async searchMealsByName(name: string): Promise<Meal[]> {
    const cacheKey = `search_${name}`;
    const cached = getCachedData<Meal[]>(cacheKey);
    if (cached) return cached;

    const response = await axios.get(`${API_BASE_URL}/search.php`, {
      params: { s: name }
    });
    const meals = response.data.meals || [];
    setCachedData(cacheKey, meals);
    return meals;
  },

  async getMealById(id: string): Promise<Meal | null> {
    const cacheKey = `meal_${id}`;
    const cached = getCachedData<Meal | null>(cacheKey);
    if (cached) return cached;

    const response = await axios.get(`${API_BASE_URL}/lookup.php`, {
      params: { i: id }
    });
    const meal = response.data.meals?.[0] || null;
    setCachedData(cacheKey, meal);
    return meal;
  },

  async getRandomMeal(): Promise<Meal | null> {
    const response = await axios.get(`${API_BASE_URL}/random.php`);
    return response.data.meals?.[0] || null;
  },

  async getAllCategories(): Promise<Category[]> {
    const cacheKey = 'categories';
    const cached = getCachedData<Category[]>(cacheKey);
    if (cached) return cached;

    const response = await axios.get(`${API_BASE_URL}/categories.php`);
    const categories = response.data.categories || [];
    setCachedData(cacheKey, categories);
    return categories;
  },

  async filterByCategory(category: string): Promise<Meal[]> {
    const cacheKey = `category_${category}`;
    const cached = getCachedData<Meal[]>(cacheKey);
    if (cached) return cached;

    const response = await axios.get(`${API_BASE_URL}/filter.php`, {
      params: { c: category }
    });
    const meals = response.data.meals || [];
    
    const detailedMeals = await Promise.all(
      meals.slice(0, 12).map(async (meal: { idMeal: string }) => {
        return await this.getMealById(meal.idMeal);
      })
    );
    
    const validMeals = detailedMeals.filter((meal): meal is Meal => meal !== null);
    setCachedData(cacheKey, validMeals);
    return validMeals;
  }
};
