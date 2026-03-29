-- AusCarValuation Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: car_listings (stores comparable sales data)
CREATE TABLE IF NOT EXISTS car_listings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  variant TEXT,
  transmission TEXT NOT NULL, -- 'auto' or 'manual'
  fuel_type TEXT NOT NULL, -- 'petrol', 'diesel', 'electric', 'hybrid'
  min_kms INTEGER NOT NULL,
  max_kms INTEGER NOT NULL,
  min_price INTEGER NOT NULL,
  max_price INTEGER NOT NULL,
  source TEXT NOT NULL, -- e.g., 'CarsGuide', 'carsales'
  last_updated DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_car_listings_make_model_year ON car_listings(make, model, year);

-- Table: user_valuations (if we add user accounts later)
CREATE TABLE IF NOT EXISTS user_valuations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id), -- if using Supabase Auth
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  odometer INTEGER NOT NULL,
  transmission TEXT NOT NULL,
  fuel_type TEXT NOT NULL,
  condition TEXT NOT NULL,
  estimated_value INTEGER NOT NULL,
  price_range_low INTEGER NOT NULL,
  price_range_high INTEGER NOT NULL,
  confidence TEXT NOT NULL, -- 'high', 'medium', 'low'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS) on user_valuations
ALTER TABLE user_valuations ENABLE ROW LEVEL SECURITY;

-- Policy: users can only see their own valuations
CREATE POLICY "Users can view own valuations" ON user_valuations
  FOR ALL USING (auth.uid() = user_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for car_listings
CREATE TRIGGER update_car_listings_updated_at
  BEFORE UPDATE ON car_listings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Sample data insert (optional - our seed data)
-- We'll provide a separate seed script

COMMENT ON TABLE car_listings IS 'Stores car valuation data from various sources (listings, market data)';
