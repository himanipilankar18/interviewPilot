# InterviewPilot - Development Guide

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd interview-pilot-new
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your API keys:

```env
OPENAI_API_KEY=your_api_key_here
# OR
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_key_here
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure Explained

```
interview-pilot-new/
├── app/                        # Next.js App Router
│   ├── page.tsx               # Landing page (/)
│   ├── layout.tsx             # Root layout with metadata
│   ├── globals.css            # Global styles
│   ├── dashboard/
│   │   └── page.tsx          # Dashboard (/dashboard)
│   └── interview/
│       ├── setup/
│       │   └── page.tsx      # Interview setup (/interview/setup)
│       └── live/
│           └── page.tsx      # Live interview (/interview/live)
│
├── modules/                    # Core business logic (framework-agnostic)
│   ├── interview/             # Interview management
│   │   ├── types.ts          # TypeScript interfaces
│   │   ├── questionGenerator.ts  # AI question generation
│   │   └── interviewEngine.ts    # Interview flow logic
│   ├── behavior-analysis/     # Behavioral analysis
│   │   ├── types.ts          # Analysis types
│   │   ├── videoAnalysis.ts  # Facial & eye tracking
│   │   ├── audioAnalysis.ts  # Voice confidence metrics
│   │   └── communicationAnalysis.ts  # Answer structure
│   ├── scoring/               # Scoring algorithms
│   │   ├── types.ts
│   │   ├── confidenceScoring.ts
│   │   └── aggregateScores.ts
│   └── feedback/              # Feedback generation
│       ├── feedbackGenerator.ts
│       └── reportBuilder.ts
│
├── components/                 # React components (to be created)
│   ├── interview/
│   ├── analysis/
│   └── feedback/
│
├── lib/                       # Utilities and helpers
│   ├── ai.ts                 # AI service wrapper
│   ├── media.ts              # Media capture utilities
│   ├── utils.ts              # General utilities
│   └── config.ts             # Environment configuration
│
├── services/                  # External integrations (to be created)
│   ├── openai.ts
│   └── storage.ts
│
└── public/                    # Static assets
```

---

## 🛠️ Development Workflow

### Phase 1: Basic Setup ✅ (COMPLETED)

- ✅ Next.js project initialization
- ✅ Landing page with feature highlights
- ✅ Interview setup page
- ✅ Live interview page (skeleton)
- ✅ Dashboard page (mock data)
- ✅ Core module structure

### Phase 2: Media Capture (PRIORITY)

**Files to Create/Modify:**

1. `components/interview/WebcamCapture.tsx`
   - Initialize camera stream
   - Display video feed
   - Handle permissions

2. `components/interview/AudioRecorder.tsx`
   - Start/stop recording
   - Real-time audio visualization
   - Export audio blob

3. Update `app/interview/live/page.tsx`
   - Integrate WebcamCapture
   - Integrate AudioRecorder
   - Handle recording state

**Implementation Steps:**

```typescript
// Example: WebcamCapture.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { requestMediaPermissions } from "@/lib/media";

export function WebcamCapture() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    async function init() {
      const mediaStream = await requestMediaPermissions();
      if (mediaStream && videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
      }
    }
    init();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      playsInline
      muted
      className="w-full h-full object-cover rounded-lg"
    />
  );
}
```

### Phase 3: AI Integration

**Files to Modify:**

1. `lib/ai.ts` - Implement actual API calls
2. `modules/interview/questionGenerator.ts` - Connect to AI
3. `modules/feedback/feedbackGenerator.ts` - AI-powered feedback

**OpenAI Integration Example:**

```bash
npm install openai
```

```typescript
// lib/ai.ts
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateQuestions(type: string): Promise<string[]> {
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "system",
        content: "You are an expert HR interviewer."
      },
      {
        role: "user",
        content: `Generate 5 ${type} interview questions.`
      }
    ],
  });

  return response.choices[0].message.content.split('\n').filter(q => q.trim());
}
```

### Phase 4: Behavior Analysis Implementation

**Priority Components:**

1. **Face Detection** (HIGH PRIORITY)
   - Install: `npm install @mediapipe/face_mesh @mediapipe/camera_utils`
   - Or: `npm install face-api.js`
   - Implement in `modules/behavior-analysis/videoAnalysis.ts`

2. **Speech-to-Text** (HIGH PRIORITY)
   - Option 1: Web Speech API (free, browser-native)
   - Option 2: OpenAI Whisper API
   - Implement real-time transcription

3. **Audio Analysis** (MEDIUM PRIORITY)
   - Already scaffolded in `audioAnalysis.ts`
   - Test filler word detection
   - Implement speaking pace calculation

**MediaPipe Face Mesh Example:**

```typescript
import { FaceMesh } from '@mediapipe/face_mesh';
import { Camera } from '@mediapipe/camera_utils';

const faceMesh = new FaceMesh({
  locateFile: (file) => {
    return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
  }
});

faceMesh.setOptions({
  maxNumFaces: 1,
  refineLandmarks: true,
  minDetectionConfidence: 0.5,
  minTrackingConfidence: 0.5
});

faceMesh.onResults((results) => {
  if (results.multiFaceLandmarks) {
    // Analyze landmarks for eye contact, facial expressions
    analyzeFacialFeatures(results.multiFaceLandmarks[0]);
  }
});

const camera = new Camera(videoElement, {
  onFrame: async () => {
    await faceMesh.send({image: videoElement});
  },
  width: 1280,
  height: 720
});

camera.start();
```

### Phase 5: Scoring & Feedback

**Files Already Created:**
- ✅ `modules/scoring/confidenceScoring.ts`
- ✅ `modules/scoring/aggregateScores.ts`
- ✅ `modules/feedback/feedbackGenerator.ts`

**TODO:**
- Test scoring algorithms with real data
- Tune scoring weights
- Enhance feedback prompts

### Phase 6: Feedback Report Page

**Create:** `app/feedback/[id]/page.tsx`

```typescript
"use client";

import { useParams } from 'next/navigation';

export default function FeedbackReportPage() {
  const { id } = useParams();

  // TODO: Fetch report data by ID
  // TODO: Display scores, charts, and feedback

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Interview Feedback Report</h1>
        
        {/* Score Dashboard */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {/* Score cards */}
        </div>

        {/* Detailed Feedback Sections */}
        <div className="space-y-6">
          {/* Strengths */}
          {/* Improvements */}
          {/* Suggestions */}
        </div>
      </div>
    </div>
  );
}
```

---

## 🧪 Testing Strategy

### Manual Testing Checklist

**Homepage:**
- [ ] All links work
- [ ] Feature cards display correctly
- [ ] Responsive on mobile

**Interview Setup:**
- [ ] Can select interview type
- [ ] Camera/mic permissions work
- [ ] Start button navigates to live interview

**Live Interview:**
- [ ] Video feed displays
- [ ] Questions load and display
- [ ] Can navigate between questions
- [ ] Recording state updates correctly

**Dashboard:**
- [ ] Stats display correctly
- [ ] Recent interviews list
- [ ] Navigation works

### Automated Testing (Future)

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest
```

---

## 🐛 Common Issues & Solutions

### Issue: Camera not working

**Solution:**
- Ensure HTTPS or localhost
- Check browser permissions
- Try different browser (Chrome recommended)

### Issue: TypeError: Cannot read property 'getUserMedia'

**Solution:**
- Check if running in browser (not SSR)
- Use `useEffect` for client-side code
- Wrap in `typeof window !== 'undefined'` check

### Issue: Module not found errors

**Solution:**
```bash
npm install
# If persists
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript errors

**Solution:**
```bash
npm run build
# Check for specific errors and fix
```

---

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect Vercel to your repository
3. Set environment variables in Vercel dashboard
4. Deploy!

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Environment Variables for Production

Add these in Vercel dashboard:
- `OPENAI_API_KEY` or `NEXT_PUBLIC_GEMINI_API_KEY`
- `NEXT_PUBLIC_AI_PROVIDER`
- Any optional auth/database keys

---

## 🎨 UI Enhancement Ideas

### shadcn/ui Integration

```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card dialog
```

### Framer Motion Animations

```bash
npm install framer-motion
```

```typescript
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {content}
</motion.div>
```

---

## 📖 Additional Resources

- **Next.js Docs:** https://nextjs.org/docs
- **MediaPipe:** https://google.github.io/mediapipe/solutions/face_mesh.html
- **Web Speech API:** https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API
- **OpenAI API:** https://platform.openai.com/docs
- **Gemini API:** https://ai.google.dev/docs

---

## 🤝 Contributing

When adding new features:

1. Create feature branch: `git checkout -b feature/awesome-feature`
2. Follow existing code structure
3. Add comments for complex logic
4. Test manually before committing
5. Update this guide if needed

---

## 📝 TODO List for MVP Completion

### Critical Path (Must Have)
- [ ] Implement real camera/mic capture
- [ ] Connect to AI API for question generation
- [ ] Implement speech-to-text
- [ ] Basic video analysis (face detection)
- [ ] Calculate and display scores
- [ ] Create feedback report page
- [ ] Test end-to-end flow

### Nice to Have
- [ ] Advanced facial expression analysis
- [ ] Audio confidence metrics
- [ ] Interview history persistence
- [ ] Export reports as PDF
- [ ] User authentication
- [ ] Progress tracking over time

### Polish
- [ ] Responsive design improvements
- [ ] Loading states
- [ ] Error handling
- [ ] Accessibility (ARIA labels)
- [ ] SEO optimization

---

**Happy Coding! 🚀**

For questions or issues, check the main README.md or create an issue on GitHub.
