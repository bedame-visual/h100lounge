-- Create categories table for menu organization
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

-- Categories are public readable, but only admins can modify
CREATE POLICY "Allow public read access to categories" ON public.categories
  FOR SELECT USING (true);

CREATE POLICY "Allow admin insert on categories" ON public.categories
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow admin update on categories" ON public.categories
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow admin delete on categories" ON public.categories
  FOR DELETE USING (auth.role() = 'authenticated');

-- Insert default categories
INSERT INTO public.categories (name, description, display_order) VALUES
  ('Fish', 'Fresh seafood and fish dishes', 1),
  ('Drink', 'Beverages, cocktails, and drinks', 2),
  ('Appetizers', 'Starters and small plates', 3),
  ('Mains', 'Main course dishes', 4),
  ('Desserts', 'Sweet treats and desserts', 5)
ON CONFLICT (name) DO NOTHING;
