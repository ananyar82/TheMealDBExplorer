# TheMealDB Explorer

A modern web application for exploring and discovering meal recipes from TheMealDB API. Built with React, TypeScript, and Tailwind CSS.

## Features

- **Recipe Search**: Search for meals by name with real-time results
- **Category Browser**: Browse meals by categories (Chicken, Vegan, Seafood, etc.)
- **Random Meal Generator**: Get inspired with a random meal suggestion
- **Detailed Recipe View**: View ingredients, cooking instructions, and video tutorials
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Client-Side Caching**: Fast performance with intelligent caching mechanism

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **API**: TheMealDB API
- **HTTP Client**: Axios
- **Routing**: React Router v7
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React

## Project Structure

```
├── src
│   ├── components
│   │   ├── meals          # Meal-related components
│   │   │   ├── SearchBar.tsx
│   │   │   ├── CategoryFilter.tsx
│   │   │   ├── MealCard.tsx
│   │   │   ├── MealGrid.tsx
│   │   │   └── MealDetail.tsx
│   │   └── ui             # shadcn/ui components
│   ├── pages
│   │   ├── Home.tsx       # Main page with search and browse
│   │   └── MealDetailPage.tsx  # Recipe detail page
│   ├── services
│   │   └── mealdb.ts      # API service with caching
│   ├── types
│   │   └── index.ts       # TypeScript type definitions
│   ├── App.tsx
│   ├── routes.tsx
│   └── index.css          # Global styles and design system
```

## Getting Started

### Prerequisites

- Node.js ≥ 20
- npm ≥ 10

### Installation

1. Clone the repository or download the code package
2. Extract the code package (if downloaded as zip)
3. Open the project in your IDE
4. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev -- --host 127.0.0.1
```

Or alternatively:

```bash
npx vite --host 127.0.0.1
```

The application will be available at `http://127.0.0.1:5173`

### Build

Build the application for production:

```bash
npm run build
```

### Lint

Check code quality:

```bash
npm run lint
```

## API Integration

This application uses TheMealDB API (https://www.themealdb.com/api.php) with the following endpoints:

- Search meals by name: `/search.php?s={name}`
- Get meal by ID: `/lookup.php?i={id}`
- Get random meal: `/random.php`
- List all categories: `/categories.php`
- Filter by category: `/filter.php?c={category}`

The API service includes:
- **Client-side caching**: Responses are cached for 5 minutes
- **Cache size limit**: Maximum 100 cached entries
- **Automatic cache cleanup**: LRU (Least Recently Used) eviction

## Design System

The application uses a warm, food-themed color palette:

- **Primary**: Orange (#FF6B35 / HSL 14 100% 60%) - Appetizing and energetic
- **Background**: Cream (#FFF8E7 / HSL 44 100% 96%) - Soft and inviting
- **Foreground**: Charcoal (#2C3E50 / HSL 210 22% 22%) - Clear and readable

Custom utility classes:
- `.card-shadow`: Subtle shadow effect (0 2px 8px rgba(0,0,0,0.1))
- `.card-hover`: Smooth hover animation with lift effect

## Features in Detail

### Home Page
- Sticky header with search bar and category filters
- "I'm Feeling Hungry" button for random meal discovery
- Grid layout of meal cards with images and badges
- Responsive design adapting to different screen sizes

### Recipe Detail Page
- Large recipe image
- Ingredient list with measurements
- Step-by-step cooking instructions
- Embedded YouTube video tutorial (when available)
- Category and area badges
- Back navigation to home page

### Performance Optimizations
- Lazy loading of images
- Client-side caching to reduce API calls
- Skeleton loading states for better UX
- Efficient re-rendering with React hooks

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Learn More

For more detailed information about development and deployment, check the help documentation: [Download and Building the app](https://intl.cloud.baidu.com/en/doc/MIAODA/s/download-and-building-the-app-en)
