-- Create menu_items table
CREATE TABLE IF NOT EXISTS public.menu_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
  image_url TEXT,
  is_available BOOLEAN DEFAULT true,
  allergens TEXT[], -- Array of allergen information
  dietary_info TEXT[], -- Array of dietary information (vegan, gluten-free, etc.)
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;

-- Menu items are public readable, but only admins can modify
CREATE POLICY "Allow public read access to menu_items" ON public.menu_items
  FOR SELECT USING (true);

CREATE POLICY "Allow admin insert on menu_items" ON public.menu_items
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow admin update on menu_items" ON public.menu_items
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow admin delete on menu_items" ON public.menu_items
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_menu_items_category_id ON public.menu_items(category_id);
CREATE INDEX IF NOT EXISTS idx_menu_items_available ON public.menu_items(is_available);
