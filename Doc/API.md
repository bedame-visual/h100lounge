# API Documentation

This document describes the API endpoints and database operations for the h100 Restaurant website.

## 🗄️ Database Schema

### Tables Overview

#### Categories
Organizes menu items into logical groups.

\`\`\`sql
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
\`\`\`

#### Menu Items
Stores individual menu items with detailed information.

\`\`\`sql
CREATE TABLE menu_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  allergens JSONB DEFAULT '[]',
  dietary_info JSONB DEFAULT '[]',
  is_available BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
\`\`\`

#### Admin Profiles
Stores admin user information linked to Supabase auth.

\`\`\`sql
CREATE TABLE admin_profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
\`\`\`

## 🔐 Row Level Security (RLS)

### Categories Policies
\`\`\`sql
-- Public read access
CREATE POLICY "Categories are viewable by everyone" ON categories
  FOR SELECT USING (is_active = true);

-- Admin full access
CREATE POLICY "Admins can manage categories" ON categories
  FOR ALL USING (auth.role() = 'authenticated');
\`\`\`

### Menu Items Policies
\`\`\`sql
-- Public read access for available items
CREATE POLICY "Menu items are viewable by everyone" ON menu_items
  FOR SELECT USING (is_available = true);

-- Admin full access
CREATE POLICY "Admins can manage menu items" ON menu_items
  FOR ALL USING (auth.role() = 'authenticated');
\`\`\`

### Admin Profiles Policies
\`\`\`sql
-- Users can view their own profile
CREATE POLICY "Users can view own profile" ON admin_profiles
  FOR SELECT USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON admin_profiles
  FOR UPDATE USING (auth.uid() = id);
\`\`\`

## 📡 API Endpoints

### Public Endpoints

#### GET /api/categories
Fetch all active categories with their menu items.

**Response:**
\`\`\`json
{
  "categories": [
    {
      "id": "uuid",
      "name": "Fish",
      "description": "Fresh seafood dishes",
      "display_order": 1,
      "menu_items": [
        {
          "id": "uuid",
          "name": "Grilled Salmon",
          "description": "Fresh Atlantic salmon with herbs",
          "price": "28.00",
          "image_url": "https://...",
          "allergens": ["fish"],
          "dietary_info": ["gluten-free"],
          "is_available": true
        }
      ]
    }
  ]
}
\`\`\`

#### GET /api/menu-items
Fetch all available menu items.

**Query Parameters:**
- `category_id` (optional): Filter by category
- `limit` (optional): Limit number of results
- `offset` (optional): Pagination offset

**Response:**
\`\`\`json
{
  "menu_items": [
    {
      "id": "uuid",
      "category_id": "uuid",
      "name": "Grilled Salmon",
      "description": "Fresh Atlantic salmon with herbs",
      "price": "28.00",
      "image_url": "https://...",
      "allergens": ["fish"],
      "dietary_info": ["gluten-free"],
      "is_available": true,
      "category": {
        "name": "Fish",
        "description": "Fresh seafood dishes"
      }
    }
  ],
  "total": 25,
  "page": 1,
  "limit": 10
}
\`\`\`

### Admin Endpoints (Authentication Required)

#### GET /api/admin/categories
Fetch all categories (including inactive).

**Headers:**
\`\`\`
Authorization: Bearer <supabase_jwt_token>
\`\`\`

#### POST /api/admin/categories
Create a new category.

**Request Body:**
\`\`\`json
{
  "name": "Desserts",
  "description": "Sweet treats and desserts",
  "display_order": 5,
  "is_active": true
}
\`\`\`

#### PUT /api/admin/categories/:id
Update an existing category.

#### DELETE /api/admin/categories/:id
Delete a category (and all associated menu items).

#### GET /api/admin/menu-items
Fetch all menu items (including unavailable).

#### POST /api/admin/menu-items
Create a new menu item.

**Request Body:**
\`\`\`json
{
  "category_id": "uuid",
  "name": "Chocolate Cake",
  "description": "Rich chocolate cake with ganache",
  "price": 12.00,
  "image_url": "https://...",
  "allergens": ["eggs", "dairy", "gluten"],
  "dietary_info": ["vegetarian"],
  "is_available": true,
  "display_order": 1
}
\`\`\`

#### PUT /api/admin/menu-items/:id
Update an existing menu item.

#### DELETE /api/admin/menu-items/:id
Delete a menu item.

## 🔍 Database Queries

### Common Queries

#### Get Menu Items by Category
\`\`\`sql
SELECT 
  mi.*,
  c.name as category_name,
  c.description as category_description
FROM menu_items mi
JOIN categories c ON mi.category_id = c.id
WHERE c.name = 'Fish' 
  AND mi.is_available = true
  AND c.is_active = true
ORDER BY mi.display_order, mi.name;
\`\`\`

#### Get Categories with Item Count
\`\`\`sql
SELECT 
  c.*,
  COUNT(mi.id) as item_count
FROM categories c
LEFT JOIN menu_items mi ON c.id = mi.category_id 
  AND mi.is_available = true
WHERE c.is_active = true
GROUP BY c.id
ORDER BY c.display_order;
\`\`\`

#### Search Menu Items
\`\`\`sql
SELECT mi.*, c.name as category_name
FROM menu_items mi
JOIN categories c ON mi.category_id = c.id
WHERE (
  mi.name ILIKE '%salmon%' 
  OR mi.description ILIKE '%salmon%'
)
AND mi.is_available = true
AND c.is_active = true;
\`\`\`

## 🏷️ Data Types

### Allergens
Common allergen values stored in JSONB array:
- `"dairy"`
- `"eggs"`
- `"fish"`
- `"shellfish"`
- `"tree_nuts"`
- `"peanuts"`
- `"wheat"`
- `"gluten"`
- `"soy"`
- `"sesame"`

### Dietary Information
Dietary labels stored in JSONB array:
- `"vegetarian"`
- `"vegan"`
- `"gluten-free"`
- `"dairy-free"`
- `"nut-free"`
- `"low-carb"`
- `"keto"`
- `"halal"`
- `"kosher"`

## 🔧 Supabase Client Usage

### Server-side Client
\`\`\`typescript
import { createServerClient } from '@supabase/ssr'

const supabase = createServerClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!,
  {
    cookies: {
      get(name: string) {
        return cookies().get(name)?.value
      },
    },
  }
)
\`\`\`

### Client-side Client
\`\`\`typescript
import { createBrowserClient } from '@supabase/ssr'

const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
\`\`\`

### Example Queries

#### Fetch Categories with Menu Items
\`\`\`typescript
const { data: categories, error } = await supabase
  .from('categories')
  .select(`
    *,
    menu_items (
      id,
      name,
      description,
      price,
      image_url,
      allergens,
      dietary_info,
      is_available
    )
  `)
  .eq('is_active', true)
  .eq('menu_items.is_available', true)
  .order('display_order')
  .order('display_order', { foreignTable: 'menu_items' })
\`\`\`

#### Create Menu Item
\`\`\`typescript
const { data, error } = await supabase
  .from('menu_items')
  .insert({
    category_id: categoryId,
    name: 'New Dish',
    description: 'Delicious new dish',
    price: 25.00,
    allergens: ['dairy'],
    dietary_info: ['vegetarian'],
    is_available: true
  })
  .select()
  .single()
\`\`\`

#### Update Menu Item
\`\`\`typescript
const { data, error } = await supabase
  .from('menu_items')
  .update({
    name: 'Updated Dish Name',
    price: 30.00,
    updated_at: new Date().toISOString()
  })
  .eq('id', menuItemId)
  .select()
  .single()
\`\`\`

## 🚨 Error Handling

### Common Error Responses

#### Authentication Error
\`\`\`json
{
  "error": "Authentication required",
  "code": "UNAUTHORIZED",
  "status": 401
}
\`\`\`

#### Validation Error
\`\`\`json
{
  "error": "Validation failed",
  "code": "VALIDATION_ERROR",
  "status": 400,
  "details": {
    "name": "Name is required",
    "price": "Price must be a positive number"
  }
}
\`\`\`

#### Not Found Error
\`\`\`json
{
  "error": "Resource not found",
  "code": "NOT_FOUND",
  "status": 404
}
\`\`\`

## 🔄 Real-time Updates

Supabase provides real-time subscriptions for live updates:

\`\`\`typescript
const subscription = supabase
  .channel('menu_changes')
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'menu_items'
    },
    (payload) => {
      console.log('Menu item changed:', payload)
      // Update UI accordingly
    }
  )
  .subscribe()
\`\`\`

## 📊 Performance Considerations

### Indexing
\`\`\`sql
-- Index for category lookups
CREATE INDEX idx_menu_items_category_id ON menu_items(category_id);

-- Index for availability queries
CREATE INDEX idx_menu_items_available ON menu_items(is_available);

-- Index for ordering
CREATE INDEX idx_categories_display_order ON categories(display_order);
CREATE INDEX idx_menu_items_display_order ON menu_items(display_order);
\`\`\`

### Caching
- Use Next.js static generation for public pages
- Implement Redis caching for frequently accessed data
- Use Supabase edge caching for global performance
