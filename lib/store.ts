/**
 * Zustand Store - Global State Management
 * Handles user data, beasts, steps, and game state
 */

import { create } from 'zustand';
import { supabase } from './supabase';
import type { Profile, Beast, UserBeast, UserBeastWithDetails, Item, UserItem } from '@/types/database';

// Auth state
interface AuthState {
  user: { id: string; email: string } | null;
  profile: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
}

// Beasts state
interface BeastsState {
  userBeasts: UserBeastWithDetails[];
  activeBeast: UserBeastWithDetails | null;
  availableStarters: Beast[];
}

// Steps state
interface StepsState {
  todaySteps: number;
  totalSteps: number;
  lastSyncedAt: Date | null;
}

// Inventory state
interface InventoryState {
  items: (UserItem & { item: Item })[];
}

// Encounter state
interface EncounterState {
  currentEncounter: { beast: Beast; id: string } | null;
  encounterPending: boolean;
}

// Actions
interface Actions {
  // Auth actions
  setUser: (user: { id: string; email: string } | null) => void;
  setProfile: (profile: Profile | null) => void;
  fetchProfile: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
  signOut: () => Promise<void>;

  // Beast actions
  fetchUserBeasts: () => Promise<void>;
  setActiveBeast: (beastId: string) => Promise<void>;
  fetchStarters: (personalityType: 'brave' | 'calm' | 'curious') => Promise<void>;
  selectStarter: (beastId: number) => Promise<void>;
  addExperience: (amount: number) => Promise<void>;

  // Steps actions
  addSteps: (steps: number) => void;
  syncSteps: () => Promise<void>;

  // Inventory actions
  fetchInventory: () => Promise<void>;
  useItem: (itemId: string) => Promise<void>;

  // Encounter actions
  triggerEncounter: () => Promise<void>;
  completeEncounter: (result: 'caught' | 'defeated' | 'fled') => Promise<void>;

  // General
  reset: () => void;
}

type StoreState = AuthState & BeastsState & StepsState & InventoryState & EncounterState & Actions;

const initialState: Omit<StoreState, keyof Actions> = {
  // Auth
  user: null,
  profile: null,
  isLoading: true,
  isAuthenticated: false,
  hasCompletedOnboarding: false,

  // Beasts
  userBeasts: [],
  activeBeast: null,
  availableStarters: [],

  // Steps
  todaySteps: 0,
  totalSteps: 0,
  lastSyncedAt: null,

  // Inventory
  items: [],

  // Encounter
  currentEncounter: null,
  encounterPending: false,
};

export const useStore = create<StoreState>((set, get) => ({
  ...initialState,

  // ============================================
  // AUTH ACTIONS
  // ============================================

  setUser: (user) => {
    set({
      user,
      isAuthenticated: !!user,
      isLoading: false,
    });
  },

  setProfile: (profile) => {
    set({
      profile,
      hasCompletedOnboarding: !!profile?.personality_type,
      totalSteps: profile?.total_steps || 0,
    });
  },

  fetchProfile: async () => {
    const { user } = get();
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;
      get().setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  },

  updateProfile: async (updates) => {
    const { user, profile } = get();
    if (!user || !profile) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', user.id);

      if (error) throw error;
      set({ profile: { ...profile, ...updates } });
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  },

  signOut: async () => {
    await supabase.auth.signOut();
    get().reset();
  },

  // ============================================
  // BEAST ACTIONS
  // ============================================

  fetchUserBeasts: async () => {
    const { user } = get();
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_beasts')
        .select(`
          *,
          beast:beasts(*)
        `)
        .eq('user_id', user.id)
        .order('caught_at', { ascending: false });

      if (error) throw error;

      const beasts = (data || []).map((ub: UserBeast & { beast: Beast }) => ({
        ...ub,
        beast: ub.beast,
      })) as UserBeastWithDetails[];

      const activeBeast = beasts.find((b) => b.is_active) || beasts[0] || null;

      set({ userBeasts: beasts, activeBeast });
    } catch (error) {
      console.error('Error fetching beasts:', error);
    }
  },

  setActiveBeast: async (beastId) => {
    const { user, userBeasts } = get();
    if (!user) return;

    try {
      // Deactivate all beasts
      await supabase
        .from('user_beasts')
        .update({ is_active: false })
        .eq('user_id', user.id);

      // Activate selected beast
      await supabase
        .from('user_beasts')
        .update({ is_active: true })
        .eq('id', beastId);

      const activeBeast = userBeasts.find((b) => b.id === beastId) || null;
      set({ activeBeast });
    } catch (error) {
      console.error('Error setting active beast:', error);
    }
  },

  fetchStarters: async (personalityType) => {
    try {
      const { data, error } = await supabase
        .from('beasts')
        .select('*')
        .eq('is_starter', true)
        .eq('personality_affinity', personalityType);

      if (error) throw error;
      set({ availableStarters: data || [] });
    } catch (error) {
      console.error('Error fetching starters:', error);
    }
  },

  selectStarter: async (beastId) => {
    const { user } = get();
    if (!user) return;

    try {
      // Get the beast data
      const { data: beast } = await supabase
        .from('beasts')
        .select('*')
        .eq('id', beastId)
        .single();

      if (!beast) throw new Error('Beast not found');

      // Create user_beast entry
      const { data: userBeast, error } = await supabase
        .from('user_beasts')
        .insert({
          user_id: user.id,
          beast_id: beastId,
          level: 1,
          experience: 0,
          current_hp: beast.base_hp,
          is_active: true,
          is_starter: true,
        })
        .select()
        .single();

      if (error) throw error;

      // Refresh beasts
      await get().fetchUserBeasts();

      // Mark onboarding complete
      set({ hasCompletedOnboarding: true });
    } catch (error) {
      console.error('Error selecting starter:', error);
      throw error;
    }
  },

  addExperience: async (amount) => {
    const { activeBeast, user } = get();
    if (!activeBeast || !user) return;

    const newExp = activeBeast.experience + amount;
    const expForNextLevel = activeBeast.level * 100; // Simple formula
    let newLevel = activeBeast.level;

    if (newExp >= expForNextLevel) {
      newLevel = activeBeast.level + 1;
    }

    try {
      await supabase
        .from('user_beasts')
        .update({
          experience: newExp % expForNextLevel,
          level: newLevel,
          updated_at: new Date().toISOString(),
        })
        .eq('id', activeBeast.id);

      set({
        activeBeast: {
          ...activeBeast,
          experience: newExp % expForNextLevel,
          level: newLevel,
        },
      });
    } catch (error) {
      console.error('Error adding experience:', error);
    }
  },

  // ============================================
  // STEPS ACTIONS
  // ============================================

  addSteps: (steps) => {
    set((state) => ({
      todaySteps: state.todaySteps + steps,
    }));
  },

  syncSteps: async () => {
    const { user, todaySteps, totalSteps } = get();
    if (!user || todaySteps === 0) return;

    try {
      // Log steps
      await supabase.from('step_logs').insert({
        user_id: user.id,
        steps: todaySteps,
        source: 'manual', // Will be updated when we add HealthKit/Google Fit
      });

      // Update profile total
      const newTotal = totalSteps + todaySteps;
      await supabase
        .from('profiles')
        .update({
          total_steps: newTotal,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      // Calculate and add XP (1 XP per 100 steps)
      const xpGained = Math.floor(todaySteps / 100);
      if (xpGained > 0) {
        await get().addExperience(xpGained);
      }

      set({
        totalSteps: newTotal,
        lastSyncedAt: new Date(),
      });
    } catch (error) {
      console.error('Error syncing steps:', error);
    }
  },

  // ============================================
  // INVENTORY ACTIONS
  // ============================================

  fetchInventory: async () => {
    const { user } = get();
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_items')
        .select(`
          *,
          item:items(*)
        `)
        .eq('user_id', user.id);

      if (error) throw error;
      set({ items: data || [] });
    } catch (error) {
      console.error('Error fetching inventory:', error);
    }
  },

  useItem: async (itemId) => {
    // Implement item usage logic
    console.log('Using item:', itemId);
  },

  // ============================================
  // ENCOUNTER ACTIONS
  // ============================================

  triggerEncounter: async () => {
    const { user } = get();
    if (!user) return;

    try {
      // Get a random wild beast
      const { data: beasts } = await supabase
        .from('beasts')
        .select('*')
        .eq('is_starter', false);

      if (!beasts || beasts.length === 0) return;

      const randomBeast = beasts[Math.floor(Math.random() * beasts.length)];

      // Create encounter record
      const { data: encounter, error } = await supabase
        .from('encounters')
        .insert({
          user_id: user.id,
          beast_id: randomBeast.id,
        })
        .select()
        .single();

      if (error) throw error;

      set({
        currentEncounter: { beast: randomBeast, id: encounter.id },
        encounterPending: true,
      });
    } catch (error) {
      console.error('Error triggering encounter:', error);
    }
  },

  completeEncounter: async (result) => {
    const { currentEncounter, user } = get();
    if (!currentEncounter || !user) return;

    try {
      await supabase
        .from('encounters')
        .update({ completed: true, result })
        .eq('id', currentEncounter.id);

      if (result === 'caught') {
        // Add beast to user's collection
        await supabase.from('user_beasts').insert({
          user_id: user.id,
          beast_id: currentEncounter.beast.id,
          level: 1,
          experience: 0,
          current_hp: currentEncounter.beast.base_hp,
          is_active: false,
        });

        await get().fetchUserBeasts();
      }

      set({
        currentEncounter: null,
        encounterPending: false,
      });
    } catch (error) {
      console.error('Error completing encounter:', error);
    }
  },

  // ============================================
  // GENERAL
  // ============================================

  reset: () => {
    set(initialState);
  },
}));

export default useStore;

