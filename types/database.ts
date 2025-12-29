/**
 * Database Types for Supabase
 * Auto-generated types would normally come from Supabase CLI,
 * but we define them manually for the MVP
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

// Personality types for starter selection
export type PersonalityType = 'brave' | 'calm' | 'curious';

// Beast types
export type BeastType = 'fire' | 'water' | 'nature' | 'electric' | 'shadow' | 'light';

export interface Database {
  public: {
    Tables: {
      // Users table (extends Supabase auth.users)
      profiles: {
        Row: {
          id: string;
          username: string | null;
          personality_type: PersonalityType | null;
          total_steps: number;
          trainer_level: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username?: string | null;
          personality_type?: PersonalityType | null;
          total_steps?: number;
          trainer_level?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string | null;
          personality_type?: PersonalityType | null;
          total_steps?: number;
          trainer_level?: number;
          updated_at?: string;
        };
      };

      // Beast definitions (game data)
      beasts: {
        Row: {
          id: number;
          name: string;
          type: BeastType;
          description: string;
          base_hp: number;
          base_attack: number;
          base_defense: number;
          base_speed: number;
          sprite_url: string | null;
          is_starter: boolean;
          personality_affinity: PersonalityType | null;
          rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
          created_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          type: BeastType;
          description: string;
          base_hp: number;
          base_attack: number;
          base_defense: number;
          base_speed: number;
          sprite_url?: string | null;
          is_starter?: boolean;
          personality_affinity?: PersonalityType | null;
          rarity?: 'common' | 'uncommon' | 'rare' | 'legendary';
          created_at?: string;
        };
        Update: {
          name?: string;
          type?: BeastType;
          description?: string;
          base_hp?: number;
          base_attack?: number;
          base_defense?: number;
          base_speed?: number;
          sprite_url?: string | null;
          is_starter?: boolean;
          personality_affinity?: PersonalityType | null;
          rarity?: 'common' | 'uncommon' | 'rare' | 'legendary';
        };
      };

      // User's beasts (instances of beasts owned by users)
      user_beasts: {
        Row: {
          id: string;
          user_id: string;
          beast_id: number;
          nickname: string | null;
          level: number;
          experience: number;
          current_hp: number;
          is_active: boolean;
          is_starter: boolean;
          caught_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          beast_id: number;
          nickname?: string | null;
          level?: number;
          experience?: number;
          current_hp?: number;
          is_active?: boolean;
          is_starter?: boolean;
          caught_at?: string;
          updated_at?: string;
        };
        Update: {
          nickname?: string | null;
          level?: number;
          experience?: number;
          current_hp?: number;
          is_active?: boolean;
          updated_at?: string;
        };
      };

      // Moves that beasts can learn
      moves: {
        Row: {
          id: number;
          name: string;
          type: BeastType;
          power: number;
          accuracy: number;
          description: string;
          created_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          type: BeastType;
          power: number;
          accuracy: number;
          description: string;
          created_at?: string;
        };
        Update: {
          name?: string;
          type?: BeastType;
          power?: number;
          accuracy?: number;
          description?: string;
        };
      };

      // Beast moves junction table
      beast_moves: {
        Row: {
          id: number;
          beast_id: number;
          move_id: number;
          learn_level: number;
        };
        Insert: {
          id?: number;
          beast_id: number;
          move_id: number;
          learn_level: number;
        };
        Update: {
          beast_id?: number;
          move_id?: number;
          learn_level?: number;
        };
      };

      // User's learned moves for their beasts
      user_beast_moves: {
        Row: {
          id: string;
          user_beast_id: string;
          move_id: number;
          slot: number;
        };
        Insert: {
          id?: string;
          user_beast_id: string;
          move_id: number;
          slot: number;
        };
        Update: {
          move_id?: number;
          slot?: number;
        };
      };

      // Items
      items: {
        Row: {
          id: number;
          name: string;
          description: string;
          type: 'healing' | 'capture' | 'boost' | 'evolution';
          effect_value: number;
          rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
          sprite_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          description: string;
          type: 'healing' | 'capture' | 'boost' | 'evolution';
          effect_value: number;
          rarity?: 'common' | 'uncommon' | 'rare' | 'legendary';
          sprite_url?: string | null;
          created_at?: string;
        };
        Update: {
          name?: string;
          description?: string;
          type?: 'healing' | 'capture' | 'boost' | 'evolution';
          effect_value?: number;
          rarity?: 'common' | 'uncommon' | 'rare' | 'legendary';
          sprite_url?: string | null;
        };
      };

      // User's inventory
      user_items: {
        Row: {
          id: string;
          user_id: string;
          item_id: number;
          quantity: number;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          item_id: number;
          quantity?: number;
          updated_at?: string;
        };
        Update: {
          quantity?: number;
          updated_at?: string;
        };
      };

      // Step logs for tracking and validation
      step_logs: {
        Row: {
          id: string;
          user_id: string;
          steps: number;
          source: 'healthkit' | 'google_fit' | 'manual';
          recorded_at: string;
          validated: boolean;
        };
        Insert: {
          id?: string;
          user_id: string;
          steps: number;
          source: 'healthkit' | 'google_fit' | 'manual';
          recorded_at?: string;
          validated?: boolean;
        };
        Update: {
          validated?: boolean;
        };
      };

      // Wild encounters
      encounters: {
        Row: {
          id: string;
          user_id: string;
          beast_id: number;
          triggered_at: string;
          completed: boolean;
          result: 'caught' | 'defeated' | 'fled' | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          beast_id: number;
          triggered_at?: string;
          completed?: boolean;
          result?: 'caught' | 'defeated' | 'fled' | null;
        };
        Update: {
          completed?: boolean;
          result?: 'caught' | 'defeated' | 'fled' | null;
        };
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
}

// Helper types for easier use
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Beast = Database['public']['Tables']['beasts']['Row'];
export type UserBeast = Database['public']['Tables']['user_beasts']['Row'];
export type Move = Database['public']['Tables']['moves']['Row'];
export type Item = Database['public']['Tables']['items']['Row'];
export type UserItem = Database['public']['Tables']['user_items']['Row'];
export type StepLog = Database['public']['Tables']['step_logs']['Row'];
export type Encounter = Database['public']['Tables']['encounters']['Row'];

// Extended types with relations
export interface UserBeastWithDetails extends UserBeast {
  beast: Beast;
  moves?: Move[];
}

export interface EncounterWithBeast extends Encounter {
  beast: Beast;
}

