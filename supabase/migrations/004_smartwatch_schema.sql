-- =============================================
-- Smart Watch Ecommerce Store - Complete Schema
-- Run this in Supabase SQL Editor
-- =============================================

-- Drop existing tables
DROP TABLE IF EXISTS order_tracking CASCADE;
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;
DROP TABLE IF EXISTS contacts CASCADE;
DROP TABLE IF EXISTS admins CASCADE;

-- =============================================
-- PROFILES (User Roles)
-- =============================================
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  name TEXT,
  email TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  role TEXT CHECK (role IN ('admin', 'customer')) DEFAULT 'customer',
  created_at TIMESTAMPTZ DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc', now())
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own profile"
ON profiles FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Users update own profile"
ON profiles FOR UPDATE
USING (auth.uid() = id);

CREATE POLICY "Admin full access profiles"
ON profiles FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);

-- Allow insert for new users
CREATE POLICY "Users can insert own profile"
ON profiles FOR INSERT
WITH CHECK (auth.uid() = id);

-- =============================================
-- CATEGORIES
-- =============================================
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  image TEXT,
  created_at TIMESTAMPTZ DEFAULT timezone('utc', now())
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read categories"
ON categories FOR SELECT USING (true);

CREATE POLICY "Admin manage categories"
ON categories FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);

-- Insert Smart Watch categories
INSERT INTO categories (name, slug, description) VALUES
  ('Fitness', 'fitness', 'Fitness and health tracking smart watches'),
  ('Luxury', 'luxury', 'Premium luxury smart watches'),
  ('Sports', 'sports', 'Rugged sports and outdoor smart watches'),
  ('Classic', 'classic', 'Classic design smart watches'),
  ('Kids', 'kids', 'Smart watches designed for children');

-- =============================================
-- PRODUCTS (Smart Watches)
-- =============================================
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL,
  discount NUMERIC DEFAULT 0,
  stock INT DEFAULT 0,
  brand TEXT DEFAULT 'SmartTime',
  category TEXT,
  category_id UUID REFERENCES categories(id),
  
  -- Smart Watch specific specs stored as JSONB
  specs JSONB DEFAULT '{}'::jsonb,
  -- Example specs:
  -- {
  --   "display_size": "1.9 inch",
  --   "display_type": "AMOLED",
  --   "resolution": "454x454",
  --   "battery_life": "7 days",
  --   "water_resistance": "5ATM",
  --   "gps": true,
  --   "heart_rate": true,
  --   "spo2": true,
  --   "sleep_tracking": true,
  --   "nfc_payment": true,
  --   "bluetooth": "5.2",
  --   "compatibility": ["iOS", "Android"],
  --   "strap_material": "Silicone",
  --   "case_material": "Aluminum",
  --   "warranty": "1 year"
  -- }
  
  images TEXT[] DEFAULT ARRAY[]::TEXT[],
  image TEXT,
  colors TEXT[] DEFAULT ARRAY['Black']::TEXT[],
  in_stock BOOLEAN DEFAULT true,
  
  -- SEO Fields
  meta_title TEXT,
  meta_description TEXT,
  meta_keywords TEXT[] DEFAULT ARRAY[]::TEXT[],
  og_title TEXT,
  og_description TEXT,
  og_type TEXT DEFAULT 'product',
  twitter_title TEXT,
  twitter_description TEXT,
  seo_title TEXT,
  seo_description TEXT,
  schema_description TEXT,
  
  created_at TIMESTAMPTZ DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc', now())
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read products"
ON products FOR SELECT USING (true);

CREATE POLICY "Admin manage products"
ON products FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);

-- Also allow unauthenticated inserts for admin panel (temporary for dev)
CREATE POLICY "Allow product inserts" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow product updates" ON products FOR UPDATE USING (true);
CREATE POLICY "Allow product deletes" ON products FOR DELETE USING (true);

-- =============================================
-- ORDERS
-- =============================================
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT,
  postal_code TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'packed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled')),
  total_price NUMERIC NOT NULL,
  items JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc', now())
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own orders"
ON orders FOR SELECT
USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users create orders"
ON orders FOR INSERT
WITH CHECK (true);

CREATE POLICY "Admin manage orders"
ON orders FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);

-- Allow order updates
CREATE POLICY "Allow order updates" ON orders FOR UPDATE USING (true);

-- =============================================
-- ORDER ITEMS
-- =============================================
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders ON DELETE CASCADE,
  product_id UUID REFERENCES products,
  product_name TEXT,
  quantity INT NOT NULL,
  price NUMERIC NOT NULL,
  created_at TIMESTAMPTZ DEFAULT timezone('utc', now())
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own order items"
ON order_items FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM orders
    WHERE orders.id = order_items.order_id
    AND (orders.user_id = auth.uid() OR orders.user_id IS NULL)
  )
);

CREATE POLICY "Allow order items insert" ON order_items FOR INSERT WITH CHECK (true);

CREATE POLICY "Admin manage order items"
ON order_items FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);

-- =============================================
-- ORDER TRACKING (Product Journey)
-- =============================================
CREATE TABLE order_tracking (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders ON DELETE CASCADE,
  status TEXT NOT NULL,
  message TEXT,
  location TEXT,
  updated_at TIMESTAMPTZ DEFAULT timezone('utc', now())
);

ALTER TABLE order_tracking ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own tracking"
ON order_tracking FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM orders
    WHERE orders.id = order_tracking.order_id
    AND (orders.user_id = auth.uid() OR orders.user_id IS NULL)
  )
);

CREATE POLICY "Admin manage tracking"
ON order_tracking FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);

CREATE POLICY "Allow tracking insert" ON order_tracking FOR INSERT WITH CHECK (true);

-- =============================================
-- CONTACTS
-- =============================================
CREATE TABLE contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied')),
  created_at TIMESTAMPTZ DEFAULT timezone('utc', now())
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact" ON contacts FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin view contacts" ON contacts FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);

-- =============================================
-- ADMINS TABLE (Legacy support)
-- =============================================
CREATE TABLE admins (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT,
  role TEXT DEFAULT 'admin',
  created_at TIMESTAMPTZ DEFAULT timezone('utc', now())
);

ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all on admins" ON admins FOR ALL USING (true);

-- Insert default admin (password: admin123)
INSERT INTO admins (email, password, name, role) VALUES
('admin@smartwatch.store', '$2b$10$yIC3/qty/VgA211h2QPizOg55cUbBhJWW21Swq21k8A/o.7sEqepm', 'Admin', 'admin');

-- =============================================
-- INDEXES
-- =============================================
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_brand ON products(brand);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_order_tracking_order ON order_tracking(order_id);

-- =============================================
-- SAMPLE SMART WATCH PRODUCTS
-- =============================================
INSERT INTO products (name, slug, description, price, discount, stock, brand, category, specs, image, colors, in_stock) VALUES
(
  'SmartTime Pro Ultra',
  'smarttime-pro-ultra',
  'Premium smart watch with advanced health monitoring, GPS, and 7-day battery life. Features a stunning 1.9" AMOLED display with always-on functionality.',
  49999,
  5000,
  50,
  'SmartTime',
  'luxury',
  '{"display_size": "1.9 inch", "display_type": "AMOLED", "resolution": "454x454", "battery_life": "7 days", "water_resistance": "5ATM", "gps": true, "heart_rate": true, "spo2": true, "sleep_tracking": true, "nfc_payment": true, "bluetooth": "5.2", "compatibility": ["iOS", "Android"], "strap_material": "Titanium Link", "case_material": "Titanium", "warranty": "2 years"}',
  'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800',
  ARRAY['Midnight Black', 'Silver', 'Gold'],
  true
),
(
  'FitTrack Active',
  'fittrack-active',
  'Your perfect fitness companion with 100+ workout modes, real-time heart rate monitoring, and comprehensive sleep analysis.',
  24999,
  3000,
  80,
  'SmartTime',
  'fitness',
  '{"display_size": "1.4 inch", "display_type": "AMOLED", "resolution": "320x320", "battery_life": "14 days", "water_resistance": "5ATM", "gps": true, "heart_rate": true, "spo2": true, "sleep_tracking": true, "workout_modes": 100, "bluetooth": "5.0", "compatibility": ["iOS", "Android"], "strap_material": "Silicone", "case_material": "Aluminum", "warranty": "1 year"}',
  'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800',
  ARRAY['Black', 'Blue', 'Green'],
  true
),
(
  'SportX Rugged',
  'sportx-rugged',
  'Built for extreme adventures with military-grade durability, dual-band GPS, and 21-day battery life. Conquer any terrain.',
  34999,
  0,
  40,
  'SmartTime',
  'sports',
  '{"display_size": "1.5 inch", "display_type": "MIP", "resolution": "360x360", "battery_life": "21 days", "water_resistance": "10ATM", "gps": true, "dual_band_gps": true, "heart_rate": true, "spo2": true, "altimeter": true, "barometer": true, "compass": true, "bluetooth": "5.2", "compatibility": ["iOS", "Android"], "strap_material": "Nylon", "case_material": "Fiber-reinforced Polymer", "military_standard": "MIL-STD-810G", "warranty": "2 years"}',
  'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800',
  ARRAY['Army Green', 'Desert Tan', 'Stealth Black'],
  true
),
(
  'ClassicTime Heritage',
  'classictime-heritage',
  'Timeless elegance meets modern technology. Traditional watch design with smart features hidden within.',
  39999,
  4000,
  30,
  'SmartTime',
  'classic',
  '{"display_size": "1.3 inch", "display_type": "AMOLED", "resolution": "390x390", "battery_life": "5 days", "water_resistance": "3ATM", "heart_rate": true, "notifications": true, "bluetooth": "5.0", "compatibility": ["iOS", "Android"], "strap_material": "Genuine Leather", "case_material": "Stainless Steel", "sapphire_glass": true, "warranty": "2 years"}',
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
  ARRAY['Rose Gold', 'Silver', 'Black'],
  true
),
(
  'KidSafe Watch',
  'kidsafe-watch',
  'Keep your children safe with GPS tracking, SOS button, and two-way calling. Designed for kids aged 4-12.',
  12999,
  1500,
  100,
  'SmartTime',
  'kids',
  '{"display_size": "1.4 inch", "display_type": "TFT", "resolution": "240x240", "battery_life": "3 days", "water_resistance": "IP68", "gps": true, "sos_button": true, "two_way_calling": true, "geofencing": true, "bluetooth": "4.2", "compatibility": ["iOS", "Android"], "strap_material": "Soft Silicone", "case_material": "Plastic", "warranty": "1 year"}',
  'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=800',
  ARRAY['Blue', 'Pink', 'Green', 'Orange'],
  true
),
(
  'BudgetFit Lite',
  'budgetfit-lite',
  'Affordable smart watch with essential fitness features. Perfect for beginners and budget-conscious buyers.',
  7999,
  1000,
  150,
  'SmartTime',
  'fitness',
  '{"display_size": "1.3 inch", "display_type": "TFT", "resolution": "240x240", "battery_life": "10 days", "water_resistance": "IP68", "heart_rate": true, "sleep_tracking": true, "step_counter": true, "bluetooth": "5.0", "compatibility": ["iOS", "Android"], "strap_material": "Silicone", "case_material": "Plastic", "warranty": "6 months"}',
  'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800',
  ARRAY['Black', 'White', 'Navy'],
  true
);

-- =============================================
-- SUCCESS!
-- =============================================
-- ✅ Smart Watch Store schema created
-- ✅ Admin user: admin@smartwatch.store / admin123
-- ✅ 6 sample smart watches added
-- ✅ Order tracking system ready
-- ✅ Full RLS policies configured

