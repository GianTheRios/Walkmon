-- RESET SCRIPT: Run this first to clean up existing tables
-- WARNING: This will delete all data!

-- Drop all tables in reverse dependency order
DROP TABLE IF EXISTS encounters CASCADE;
DROP TABLE IF EXISTS step_logs CASCADE;
DROP TABLE IF EXISTS user_items CASCADE;
DROP TABLE IF EXISTS items CASCADE;
DROP TABLE IF EXISTS user_beast_moves CASCADE;
DROP TABLE IF EXISTS beast_moves CASCADE;
DROP TABLE IF EXISTS moves CASCADE;
DROP TABLE IF EXISTS user_beasts CASCADE;
DROP TABLE IF EXISTS beasts CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- Drop the trigger and function
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS handle_new_user();

-- Confirm reset
SELECT 'Database reset complete! Now run 001_initial_schema.sql' as status;

