/**
 * Environment Variables Configuration
 * Create a .env.local file with these variables
 */

// Example .env.local file:
/*
# AI Services
OPENAI_API_KEY=your_openai_api_key_here
# OR
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here

# Optional: Authentication (Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Optional: Database (PostgreSQL via Neon)
DATABASE_URL=postgresql://username:password@hostname:port/database?sslmode=require

# Optional: Storage (for video/audio uploads)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
*/

export const config = {
  ai: {
    provider: (process.env.NEXT_PUBLIC_AI_PROVIDER as "openai" | "gemini") || "openai",
    apiKey: process.env.OPENAI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || "",
  },
  features: {
    videoAnalysis: process.env.NEXT_PUBLIC_ENABLE_VIDEO_ANALYSIS === "true",
    audioAnalysis: process.env.NEXT_PUBLIC_ENABLE_AUDIO_ANALYSIS === "true",
  },
};
