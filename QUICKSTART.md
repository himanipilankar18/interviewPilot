# 🚀 InterviewPilot - Quick Start Guide

## Get Running in 5 Minutes

### Step 1: Install Dependencies (2 min)

```bash
cd interview-pilot-new
npm install
```

This installs:
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- ESLint

### Step 2: Start Dev Server (30 sec)

```bash
npm run dev
```

Open: http://localhost:3000

✅ **You should see:** Modern landing page with InterviewPilot branding

---

## Test the Pages

### Landing Page (/)
- View feature cards
- Click "Start Practice Interview"

### Setup Page (/interview/setup)
- Select interview type
- Click "Allow Camera & Microphone Access"
- Click "Start Interview"

### Live Interview (/interview/live)
- View question display
- See webcam placeholder
- Test navigation buttons

### Dashboard (/dashboard)
- View mock statistics
- See recent interviews list

---

## Next: Add AI Integration

### Option 1: OpenAI (Recommended)

```bash
npm install openai
```

Create `.env.local`:
```env
OPENAI_API_KEY=sk-your-key-here
```

Update `lib/ai.ts`:
```typescript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateQuestions(type: string) {
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "system",
        content: "You are an expert HR interviewer."
      },
      {
        role: "user",
        content: `Generate 5 ${type} behavioral interview questions.`
      }
    ],
  });

  return response.choices[0].message.content.split('\n');
}
```

### Option 2: Google Gemini (Free tier available)

```bash
npm install @google/generative-ai
```

Create `.env.local`:
```env
NEXT_PUBLIC_GEMINI_API_KEY=your-key-here
```

---

## Next: Enable Speech-to-Text

Add to `app/interview/live/page.tsx`:

```typescript
const recognition = new (window as any).webkitSpeechRecognition();
recognition.continuous = true;
recognition.interimResults = true;

recognition.onresult = (event: any) => {
  const transcript = Array.from(event.results)
    .map((result: any) => result[0].transcript)
    .join('');
  setTranscript(transcript);
};

recognition.start();
```

---

## Next: Add Face Detection (Optional)

```bash
npm install @mediapipe/face_mesh @mediapipe/camera_utils
```

See `modules/behavior-analysis/videoAnalysis.ts` for integration guide.

---

## Common Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npx tsc --noEmit
```

---

## File Structure Reference

```
Key Files to Edit:
├── app/interview/live/page.tsx    # Main interview interface
├── lib/ai.ts                       # AI integration
├── modules/interview/
│   └── questionGenerator.ts        # Question logic
└── modules/behavior-analysis/      # Analysis modules
```

---

## Quick Customization

### Change Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: "#your-color",
  secondary: "#your-color",
}
```

### Change Interview Types

Edit `modules/interview/types.ts`:
```typescript
export enum InterviewType {
  YOUR_TYPE = "your_type",
}
```

### Add New Questions

Edit `modules/interview/questionGenerator.ts` - see `getQuestionBank()` method.

---

## Need Help?

- 📖 **Full Guide:** README.md
- 🛠️ **Development:** DEVELOPMENT.md
- 📊 **Project Info:** PROJECT_SUMMARY.md

---

## Demo for Hackathon

### 5-Minute Demo Script

1. **Show Landing (30s)**
   - Explain unique value: behavioral analysis
   - Highlight feature cards

2. **Setup Interview (1min)**
   - Select type
   - Grant permissions
   - Start

3. **Live Interview (2min)**
   - Answer a question
   - Show real-time video
   - Navigate questions
   - Demonstrate recording

4. **Show Scoring Code (1min)**
   - Open `modules/scoring/confidenceScoring.ts`
   - Explain metrics
   - Show feedback generation

5. **Wrap Up (30s)**
   - Future vision
   - Tech stack
   - Competitive advantages

---

## Troubleshooting

**Port already in use?**
```bash
npm run dev -- -p 3001
```

**TypeScript errors?**
```bash
rm -rf .next
npm run dev
```

**Camera not working?**
- Use Chrome browser
- Ensure HTTPS or localhost
- Check browser permissions

---

**You're Ready! Start Building! 🎉**

Follow DEVELOPMENT.md for phase-by-phase implementation guide.
