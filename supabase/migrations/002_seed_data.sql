-- Walkmon Seed Data
-- Initial beasts, moves, and items for the game

-- ============================================
-- STARTER BEASTS (3 per personality type = 9 total)
-- ============================================

-- BRAVE/FIRE STARTERS
INSERT INTO beasts (name, type, description, base_hp, base_attack, base_defense, base_speed, is_starter, personality_affinity, rarity) VALUES
('Emberpup', 'fire', 'A fiery pup with a burning spirit. Its tail flame grows brighter when excited.', 90, 65, 45, 60, true, 'brave', 'common'),
('Blazefin', 'fire', 'A fierce fish-like beast that swims through lava. Its scales glow like embers.', 85, 70, 40, 65, true, 'brave', 'common'),
('Cinderkit', 'fire', 'A playful kitten made of living flame. Leaves tiny fire pawprints wherever it walks.', 80, 60, 50, 70, true, 'brave', 'common');

-- CALM/WATER STARTERS
INSERT INTO beasts (name, type, description, base_hp, base_attack, base_defense, base_speed, is_starter, personality_affinity, rarity) VALUES
('Aquapup', 'water', 'A serene puppy that loves to swim. Its fur is always mysteriously damp.', 100, 50, 60, 50, true, 'calm', 'common'),
('Tideling', 'water', 'A gentle creature born from sea foam. It brings calm wherever it goes.', 95, 45, 65, 55, true, 'calm', 'common'),
('Dewdrop', 'water', 'A tiny beast made of morning dew. It sparkles in sunlight and soothes allies.', 90, 55, 55, 60, true, 'calm', 'common');

-- CURIOUS/NATURE STARTERS
INSERT INTO beasts (name, type, description, base_hp, base_attack, base_defense, base_speed, is_starter, personality_affinity, rarity) VALUES
('Sproutling', 'nature', 'A curious creature with a flower bud on its head. It loves exploring new places.', 95, 55, 55, 55, true, 'curious', 'common'),
('Leafkit', 'nature', 'A clever kitten covered in leaves. It can camouflage perfectly in forests.', 85, 60, 50, 65, true, 'curious', 'common'),
('Mossling', 'nature', 'A soft, mossy beast that absorbs knowledge. The more it learns, the greener it gets.', 100, 50, 60, 50, true, 'curious', 'common');

-- ============================================
-- WILD BEASTS (for encounters)
-- ============================================

-- Common wild beasts
INSERT INTO beasts (name, type, description, base_hp, base_attack, base_defense, base_speed, is_starter, rarity) VALUES
('Sparkrat', 'electric', 'A small rodent that generates static electricity. Common in urban areas.', 70, 55, 35, 75, false, 'common'),
('Pebbling', 'nature', 'A tiny rock creature covered in grass. Rolls around collecting seeds.', 80, 40, 70, 30, false, 'common'),
('Glowbug', 'light', 'A luminescent insect that lights up the night. Travelers love them.', 60, 45, 40, 80, false, 'common'),
('Shadeling', 'shadow', 'A mysterious wisp that appears at dusk. No one knows where they come from.', 65, 60, 35, 70, false, 'common'),
('Flamelet', 'fire', 'A tiny dancing flame spirit. Harmless but mischievous.', 65, 55, 40, 65, false, 'common'),
('Droplet', 'water', 'A bouncy blob of water. It splits when attacked but reforms quickly.', 75, 40, 50, 55, false, 'common');

-- Uncommon wild beasts
INSERT INTO beasts (name, type, description, base_hp, base_attack, base_defense, base_speed, is_starter, rarity) VALUES
('Stormwing', 'electric', 'A bird that rides lightning storms. Its feathers crackle with energy.', 85, 70, 45, 85, false, 'uncommon'),
('Thornback', 'nature', 'A defensive beast covered in thorns. Patient and unyielding.', 100, 55, 80, 35, false, 'uncommon'),
('Duskfang', 'shadow', 'A wolf-like shadow creature. Hunts silently in the twilight.', 90, 75, 50, 70, false, 'uncommon'),
('Sunmote', 'light', 'A fragment of captured sunlight. Warm and healing.', 80, 50, 55, 75, false, 'uncommon');

-- Rare wild beasts
INSERT INTO beasts (name, type, description, base_hp, base_attack, base_defense, base_speed, is_starter, rarity) VALUES
('Infernox', 'fire', 'A majestic flame beast. Its presence raises the temperature significantly.', 110, 85, 60, 75, false, 'rare'),
('Tidalon', 'water', 'A serpentine water dragon. Commands the tides with its movements.', 120, 70, 75, 65, false, 'rare'),
('Thundermane', 'electric', 'A lion crackling with lightning. Its roar sounds like thunder.', 105, 90, 55, 80, false, 'rare');

-- ============================================
-- MOVES
-- ============================================

-- Fire moves
INSERT INTO moves (name, type, power, accuracy, description) VALUES
('Ember', 'fire', 40, 100, 'A small flame attack. May leave a burn.'),
('Fire Fang', 'fire', 65, 95, 'A fiery bite attack with sharp fangs.'),
('Flame Burst', 'fire', 80, 90, 'An explosive fire attack that damages nearby foes.'),
('Inferno', 'fire', 100, 85, 'A devastating fire storm. High power but less accurate.');

-- Water moves
INSERT INTO moves (name, type, power, accuracy, description) VALUES
('Bubble', 'water', 40, 100, 'A stream of bubbles. Simple but effective.'),
('Aqua Jet', 'water', 50, 100, 'A quick water attack that always hits first.'),
('Tidal Wave', 'water', 75, 90, 'A powerful wave that crashes into the enemy.'),
('Hydro Cannon', 'water', 100, 80, 'The ultimate water attack. Needs time to recharge.');

-- Nature moves
INSERT INTO moves (name, type, power, accuracy, description) VALUES
('Vine Whip', 'nature', 40, 100, 'A quick strike with vines.'),
('Razor Leaf', 'nature', 55, 95, 'Sharp leaves launched at high speed.'),
('Solar Beam', 'nature', 90, 100, 'Absorbs sunlight then unleashes it. Needs charging.'),
('Thorn Storm', 'nature', 75, 90, 'A barrage of thorns that may poison.');

-- Electric moves
INSERT INTO moves (name, type, power, accuracy, description) VALUES
('Spark', 'electric', 40, 100, 'A jolt of electricity.'),
('Thunder Fang', 'electric', 65, 95, 'An electrified bite that may paralyze.'),
('Thunderbolt', 'electric', 80, 100, 'A powerful electric attack.'),
('Lightning Strike', 'electric', 100, 70, 'Calls down lightning. Devastating but hard to aim.');

-- Shadow moves
INSERT INTO moves (name, type, power, accuracy, description) VALUES
('Shadow Sneak', 'shadow', 40, 100, 'Attack from the shadows. Always strikes first.'),
('Dark Pulse', 'shadow', 65, 100, 'A wave of dark energy.'),
('Nightmare', 'shadow', 80, 90, 'Inflicts terrible nightmares on the foe.'),
('Void Blast', 'shadow', 95, 85, 'A blast of pure void energy.');

-- Light moves
INSERT INTO moves (name, type, power, accuracy, description) VALUES
('Flash', 'light', 35, 100, 'A bright flash that may blind.'),
('Light Beam', 'light', 60, 100, 'A focused beam of pure light.'),
('Radiance', 'light', 75, 95, 'Bathed in holy light, damages dark foes more.'),
('Solar Flare', 'light', 100, 80, 'An intense burst of solar energy.');

-- ============================================
-- BEAST MOVES (which beasts learn which moves)
-- ============================================

-- Starter fire beasts learn fire moves
INSERT INTO beast_moves (beast_id, move_id, learn_level)
SELECT b.id, m.id, 
  CASE m.name 
    WHEN 'Ember' THEN 1 
    WHEN 'Fire Fang' THEN 5 
    WHEN 'Flame Burst' THEN 10 
    WHEN 'Inferno' THEN 20 
  END
FROM beasts b, moves m
WHERE b.type = 'fire' AND b.is_starter = true AND m.type = 'fire';

-- Starter water beasts learn water moves
INSERT INTO beast_moves (beast_id, move_id, learn_level)
SELECT b.id, m.id, 
  CASE m.name 
    WHEN 'Bubble' THEN 1 
    WHEN 'Aqua Jet' THEN 5 
    WHEN 'Tidal Wave' THEN 10 
    WHEN 'Hydro Cannon' THEN 20 
  END
FROM beasts b, moves m
WHERE b.type = 'water' AND b.is_starter = true AND m.type = 'water';

-- Starter nature beasts learn nature moves
INSERT INTO beast_moves (beast_id, move_id, learn_level)
SELECT b.id, m.id, 
  CASE m.name 
    WHEN 'Vine Whip' THEN 1 
    WHEN 'Razor Leaf' THEN 5 
    WHEN 'Thorn Storm' THEN 10 
    WHEN 'Solar Beam' THEN 20 
  END
FROM beasts b, moves m
WHERE b.type = 'nature' AND b.is_starter = true AND m.type = 'nature';

-- ============================================
-- ITEMS
-- ============================================

INSERT INTO items (name, description, type, effect_value, rarity) VALUES
-- Healing items
('Potion', 'Restores 20 HP to a beast.', 'healing', 20, 'common'),
('Super Potion', 'Restores 50 HP to a beast.', 'healing', 50, 'uncommon'),
('Hyper Potion', 'Restores 100 HP to a beast.', 'healing', 100, 'rare'),
('Full Restore', 'Fully restores HP and heals all status.', 'healing', 999, 'legendary'),

-- Capture items
('Beast Ball', 'A basic ball for catching wild beasts.', 'capture', 1, 'common'),
('Great Ball', 'A better ball with improved catch rate.', 'capture', 2, 'uncommon'),
('Ultra Ball', 'A high-quality ball for tough catches.', 'capture', 3, 'rare'),
('Master Ball', 'The ultimate ball. Never fails.', 'capture', 100, 'legendary'),

-- Boost items
('Attack Boost', 'Temporarily boosts attack power.', 'boost', 20, 'uncommon'),
('Defense Boost', 'Temporarily boosts defense.', 'boost', 20, 'uncommon'),
('Speed Boost', 'Temporarily boosts speed.', 'boost', 20, 'uncommon'),
('XP Charm', 'Doubles experience gained for one battle.', 'boost', 2, 'rare');

