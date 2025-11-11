-- Insert sample menu items for demonstration
INSERT INTO public.menu_items (name, description, price, category_id, allergens, dietary_info) VALUES
  -- Fish items
  (
    'Grilled Salmon',
    'Fresh Atlantic salmon grilled to perfection with herbs and lemon',
    28.50,
    (SELECT id FROM public.categories WHERE name = 'Fish'),
    ARRAY['fish'],
    ARRAY['gluten-free', 'dairy-free']
  ),
  (
    'Fish & Chips',
    'Beer-battered cod with crispy fries and mushy peas',
    22.00,
    (SELECT id FROM public.categories WHERE name = 'Fish'),
    ARRAY['fish', 'gluten'],
    ARRAY[]
  ),
  (
    'Tuna Tartare',
    'Fresh yellowfin tuna with avocado, cucumber, and sesame',
    24.00,
    (SELECT id FROM public.categories WHERE name = 'Fish'),
    ARRAY['fish', 'sesame'],
    ARRAY['dairy-free']
  ),
  
  -- Drink items
  (
    'House Wine Selection',
    'Curated selection of red and white wines',
    12.00,
    (SELECT id FROM public.categories WHERE name = 'Drink'),
    ARRAY['sulfites'],
    ARRAY['vegan']
  ),
  (
    'Craft Beer',
    'Local brewery selection on tap',
    8.50,
    (SELECT id FROM public.categories WHERE name = 'Drink'),
    ARRAY['gluten'],
    ARRAY[]
  ),
  (
    'Signature Cocktail',
    'Our bartender''s special creation with premium spirits',
    15.00,
    (SELECT id FROM public.categories WHERE name = 'Drink'),
    ARRAY[],
    ARRAY[]
  )
ON CONFLICT DO NOTHING;
