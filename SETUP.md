# Walkmon Setup Guide

## Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your phone (for testing)

## Getting Started

### 1. Install Dependencies

```bash
cd walkmon
npm install
```

### 2. Set Up Supabase

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to **Settings > API** and copy:
   - Project URL
   - Anon/Public Key

4. Create a `.env` file in the project root:

```
EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Set Up Database

1. Go to **SQL Editor** in your Supabase dashboard
2. Run the SQL from `supabase/migrations/001_initial_schema.sql`
3. Run the SQL from `supabase/migrations/002_seed_data.sql`

### 4. Run the App

```bash
# Start the development server
npx expo start

# Or run on specific platform
npx expo start --ios
npx expo start --android
npx expo start --web
```

### 5. Test on Your Phone

1. Download "Expo Go" from App Store or Play Store
2. Scan the QR code shown in the terminal
3. The app will load on your phone!

## Project Structure

```
walkmon/
├── app/                 # Expo Router screens
│   ├── (auth)/         # Login/Register
│   ├── (onboarding)/   # Personality quiz, starter selection
│   └── (tabs)/         # Main app tabs
├── components/          # Reusable components
│   └── ui/             # Y2K design system
├── lib/                 # Utilities and services
├── theme/               # Design tokens
├── types/               # TypeScript types
└── supabase/            # Database migrations
```

## Features

- 🐾 **Personality Quiz**: Answer questions to determine your starter beasts
- 🦴 **Beast Collection**: Collect and train unique creatures
- 👟 **Step Tracking**: Walk to earn XP and encounter wild beasts
- ⚔️ **Battle System**: Turn-based PvE combat
- 🎨 **Y2K Aesthetic**: Retro virtual pet inspired design

## Tech Stack

- **Expo** (React Native)
- **TypeScript**
- **Supabase** (PostgreSQL + Auth)
- **Zustand** (State Management)
- **React Native Reanimated** (Animations)

## Troubleshooting

### Step tracking not working?

- iOS: Go to Settings > Privacy > Motion & Fitness > Enable for Expo Go
- Android: Grant "Physical Activity" permission when prompted

### Fonts not loading?

Clear the Metro cache:
```bash
npx expo start --clear
```

### Supabase connection issues?

1. Check your `.env` file has correct values
2. Ensure your IP isn't blocked in Supabase settings
3. Check the Supabase dashboard for any errors

## Deploying

### Build for App Store / Play Store

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure your project
eas build:configure

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

## License

MIT

