-- Walkmon Database Schema
-- Run this in Supabase SQL Editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- PROFILES TABLE (extends auth.users)
-- ============================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE,
  personality_type TEXT CHECK (personality_type IN ('brave', 'calm', 'curious')),
  total_steps BIGINT DEFAULT 0,
  trainer_level INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Trigger to create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================
-- BEASTS TABLE (game data - read only for users)
-- ============================================
CREATE TABLE IF NOT EXISTS beasts (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('fire', 'water', 'nature', 'electric', 'shadow', 'light')),
  description TEXT NOT NULL,
  base_hp INTEGER NOT NULL DEFAULT 100,
  base_attack INTEGER NOT NULL DEFAULT 50,
  base_defense INTEGER NOT NULL DEFAULT 50,
  base_speed INTEGER NOT NULL DEFAULT 50,
  sprite_url TEXT,
  is_starter BOOLEAN DEFAULT FALSE,
  personality_affinity TEXT CHECK (personality_affinity IN ('brave', 'calm', 'curious')),
  rarity TEXT DEFAULT 'common' CHECK (rarity IN ('common', 'uncommon', 'rare', 'legendary')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for beasts (everyone can read)
ALTER TABLE beasts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view beasts"
  ON beasts FOR SELECT
  TO authenticated
  USING (true);

-- ============================================
-- USER_BEASTS TABLE (user's owned beasts)
-- ============================================
CREATE TABLE IF NOT EXISTS user_beasts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  beast_id INTEGER NOT NULL REFERENCES beasts(id),
  nickname TEXT,
  level INTEGER DEFAULT 1,
  experience INTEGER DEFAULT 0,
  current_hp INTEGER NOT NULL,
  is_active BOOLEAN DEFAULT FALSE,
  is_starter BOOLEAN DEFAULT FALSE,
  caught_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for user_beasts
ALTER TABLE user_beasts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own beasts"
  ON user_beasts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own beasts"
  ON user_beasts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own beasts"
  ON user_beasts FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================
-- MOVES TABLE (game data)
-- ============================================
CREATE TABLE IF NOT EXISTS moves (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('fire', 'water', 'nature', 'electric', 'shadow', 'light')),
  power INTEGER NOT NULL DEFAULT 40,
  accuracy INTEGER NOT NULL DEFAULT 100,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for moves
ALTER TABLE moves ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view moves"
  ON moves FOR SELECT
  TO authenticated
  USING (true);

-- ============================================
-- BEAST_MOVES TABLE (which beasts learn which moves)
-- ============================================
CREATE TABLE IF NOT EXISTS beast_moves (
  id SERIAL PRIMARY KEY,
  beast_id INTEGER NOT NULL REFERENCES beasts(id),
  move_id INTEGER NOT NULL REFERENCES moves(id),
  learn_level INTEGER NOT NULL DEFAULT 1,
  UNIQUE(beast_id, move_id)
);

-- RLS for beast_moves
ALTER TABLE beast_moves ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view beast_moves"
  ON beast_moves FOR SELECT
  TO authenticated
  USING (true);

-- ============================================
-- USER_BEAST_MOVES TABLE (moves a user's beast knows)
-- ============================================
CREATE TABLE IF NOT EXISTS user_beast_moves (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_beast_id UUID NOT NULL REFERENCES user_beasts(id) ON DELETE CASCADE,
  move_id INTEGER NOT NULL REFERENCES moves(id),
  slot INTEGER NOT NULL CHECK (slot >= 1 AND slot <= 4),
  UNIQUE(user_beast_id, slot)
);

-- RLS for user_beast_moves
ALTER TABLE user_beast_moves ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their beast moves"
  ON user_beast_moves FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_beasts 
      WHERE user_beasts.id = user_beast_moves.user_beast_id 
      AND user_beasts.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage their beast moves"
  ON user_beast_moves FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM user_beasts 
      WHERE user_beasts.id = user_beast_moves.user_beast_id 
      AND user_beasts.user_id = auth.uid()
    )
  );

-- ============================================
-- ITEMS TABLE (game data)
-- ============================================
CREATE TABLE IF NOT EXISTS items (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('healing', 'capture', 'boost', 'evolution')),
  effect_value INTEGER NOT NULL DEFAULT 20,
  rarity TEXT DEFAULT 'common' CHECK (rarity IN ('common', 'uncommon', 'rare', 'legendary')),
  sprite_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for items
ALTER TABLE items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view items"
  ON items FOR SELECT
  TO authenticated
  USING (true);

-- ============================================
-- USER_ITEMS TABLE (user's inventory)
-- ============================================
CREATE TABLE IF NOT EXISTS user_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  item_id INTEGER NOT NULL REFERENCES items(id),
  quantity INTEGER DEFAULT 1,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, item_id)
);

-- RLS for user_items
ALTER TABLE user_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own items"
  ON user_items FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own items"
  ON user_items FOR ALL
  USING (auth.uid() = user_id);

-- ============================================
-- STEP_LOGS TABLE (for validation)
-- ============================================
CREATE TABLE IF NOT EXISTS step_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  steps INTEGER NOT NULL,
  source TEXT NOT NULL CHECK (source IN ('healthkit', 'google_fit', 'manual')),
  recorded_at TIMESTAMPTZ DEFAULT NOW(),
  validated BOOLEAN DEFAULT TRUE
);

-- RLS for step_logs
ALTER TABLE step_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own step logs"
  ON step_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own step logs"
  ON step_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ============================================
-- ENCOUNTERS TABLE (wild beast encounters)
-- ============================================
CREATE TABLE IF NOT EXISTS encounters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  beast_id INTEGER NOT NULL REFERENCES beasts(id),
  triggered_at TIMESTAMPTZ DEFAULT NOW(),
  completed BOOLEAN DEFAULT FALSE,
  result TEXT CHECK (result IN ('caught', 'defeated', 'fled'))
);

-- RLS for encounters
ALTER TABLE encounters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own encounters"
  ON encounters FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own encounters"
  ON encounters FOR ALL
  USING (auth.uid() = user_id);

-- ============================================
-- INDEXES for performance
-- ============================================
CREATE INDEX IF NOT EXISTS idx_user_beasts_user_id ON user_beasts(user_id);
CREATE INDEX IF NOT EXISTS idx_user_beasts_active ON user_beasts(user_id, is_active);
CREATE INDEX IF NOT EXISTS idx_step_logs_user_date ON step_logs(user_id, recorded_at);
CREATE INDEX IF NOT EXISTS idx_encounters_user_id ON encounters(user_id);
CREATE INDEX IF NOT EXISTS idx_beasts_starter ON beasts(is_starter, personality_affinity);

