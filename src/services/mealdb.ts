import axios from 'axios';
import type { Meal, Category } from '@/types';

const VITE_API = (import.meta.env.VITE_API_BASE as string) || '';
const IS_BACKEND = !!VITE_API && !VITE_API.includes('themealdb.com');

// If backend configured use backend endpoints, otherwise use official API base
const API_BASE_URL = IS_BACKEND ? (VITE_API.endsWith('/api') ? VITE_API : `${VITE_API}/api`) : 'https://www.themealdb.com/api/json/v1/1';

const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000;
const CACHE_MAX = 100;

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
  if (cache.size > CACHE_MAX) {
    // simple FIFO eviction to keep size bounded
    const firstKey = cache.keys().next().value;
    if (firstKey) cache.delete(firstKey);
  }
}

async function get<T>(path: string, params?: Record<string, any>): Promise<T> {
  const url = IS_BACKEND ? `${API_BASE_URL}${path}` : `${API_BASE_URL}${path}`;
  // backend paths are already like /search?q=..., /categories, /meal/:id, /random
  const res = await axios.get<T>(url, { params });
  return res.data as unknown as T;
}

export const mealDbApi = {
  async searchMealsByName(name: string): Promise<Meal[]> {
    const cacheKey = `search_${name}`;
    const cached = getCachedData<Meal[]>(cacheKey);
    if (cached) return cached;

    if (IS_BACKEND) {
      const data = await get<{ meals: Meal[] }>(`/search`, { q: name });
      const meals = data?.meals || [];
      setCachedData(cacheKey, meals);
      return meals;
    } else {
      const data = await get<{ meals: Meal[] }>(`/search.php`, { s: name });
      const meals = data?.meals || [];
      setCachedData(cacheKey, meals);
      return meals;
    }
  },

  async getMealById(id: string): Promise<Meal | null> {
    const cacheKey = `meal_${id}`;
    const cached = getCachedData<Meal | null>(cacheKey);
    if (cached) return cached;

    if (IS_BACKEND) {
      const data = await get<{ meals: Meal[] }>(`/meal/${encodeURIComponent(id)}`);
      const meal = data?.meals?.[0] ?? null;
      setCachedData(cacheKey, meal);
      return meal;
    } else {
      const data = await get<{ meals: Meal[] }>(`/lookup.php`, { i: id });
      const meal = data?.meals?.[0] ?? null;
      setCachedData(cacheKey, meal);
      return meal;
    }
  },

  async getRandomMeal(): Promise<Meal | null> {
    if (IS_BACKEND) {
      const data = await get<{ meals: Meal[] }>(`/random`);
      return data?.meals?.[0] ?? null;
    } else {
      const data = await get<{ meals: Meal[] }>(`/random.php`);
      return data?.meals?.[0] ?? null;
    }
  },

  async getAllCategories(): Promise<Category[]> {
    const cacheKey = 'categories';
    const cached = getCachedData<Category[]>(cacheKey);
    if (cached) return cached;

    if (IS_BACKEND) {
      const data = await get<{ categories: Category[] }>(`/categories`);
      const categories = data?.categories || [];
      setCachedData(cacheKey, categories);
      return categories;
    } else {
      const data = await get<{ categories: Category[] }>(`/categories.php`);
      const categories = data?.categories || [];
      setCachedData(cacheKey, categories);
      return categories;
    }
  },

  async filterByCategory(category: string): Promise<Meal[]> {
    const cacheKey = `category_${category}`;
    const cached = getCachedData<Meal[]>(cacheKey);
    if (cached) return cached;

    if (IS_BACKEND) {
      const data = await get<{ meals: Meal[] }>(`/category/${encodeURIComponent(category)}`);
      const meals = data?.meals || [];
      setCachedData(cacheKey, meals);
      return meals;
    } else {
      const data = await get<{ meals: { idMeal: string }[] }>(`/filter.php`, { c: category });
      const meals = data?.meals || [];
      // keep your previous behavior of fetching details for first 12
      const detailedMeals = await Promise.all(
        meals.slice(0, 12).map(async (m: { idMeal: string }) => this.getMealById(m.idMeal))
      );
      const validMeals = detailedMeals.filter((m): m is Meal => m !== null);
      setCachedData(cacheKey, validMeals);
      return validMeals;
    }
  }
};
