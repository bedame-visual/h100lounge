-- Add currency column to menu_items table
ALTER TABLE menu_items 
ADD COLUMN currency VARCHAR(3) DEFAULT '$' CHECK (currency IN ('$', '₦'));

-- Update existing items to use dollar by default
UPDATE menu_items SET currency = '$' WHERE currency IS NULL;