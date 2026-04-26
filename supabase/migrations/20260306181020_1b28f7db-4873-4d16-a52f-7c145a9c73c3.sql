INSERT INTO public.courses (id, title, description, price, original_price, features, tag, duration, is_active)
VALUES 
  ('00000000-0000-0000-0000-000000000001', 'Whop Clipping Mastery', 'Complete step-by-step guide to Whop Clipping. Learn setup, management and scaling.', '₹999', '₹2,999', ARRAY['Full Whop Setup', 'Content Strategy', 'Monetization Tips', 'Community Access'], 'Best Seller', '6+ Hours', true),
  ('00000000-0000-0000-0000-000000000002', 'Insight Editor Pro', 'Master Insight Editor for creating viral short-form content with analytics.', '₹1,999', '₹3,999', ARRAY['Editor Setup & Config', 'Viral Content Formula', 'Analytics Deep Dive', '1-on-1 Support'], 'Popular', '8+ Hours', true),
  ('00000000-0000-0000-0000-000000000003', 'SMM Panel Business', 'Build and run your own SMM Panel from scratch to automation.', '₹1,999', '₹4,999', ARRAY['Panel Setup A-Z', 'API Integration', 'Payment Gateway', 'Marketing Strategy'], 'Premium', '10+ Hours', true)
ON CONFLICT (id) DO NOTHING;