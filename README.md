# Road Sense India

An interactive, mobile-first road safety awareness web application built with **React, TypeScript, Vite, Tailwind CSS, and Framer Motion**.

It teaches everyday Indian road situations in **simple English** with instant toggles for **Tamil (தமிழ்), Hindi (हिन्दी), Malayalam (മലയാളം), Kannada (ಕನ್ನಡ), and Telugu (తెలుగు)**. All scenes follow **Indian left-hand driving rules**.

---

## Features

- **Home Page**: Short introduction, course progress bar, module filter pills, and scenario cards with live top-down SVG thumbnails.
- **Full Course Page**: Structured 9-module driving class syllabus (40 complete scenarios) with persistent progress tracking (`localStorage`) across lessons and quizzes.
- **Road Signs, Road Markings & Biker Group Signals (`#/signs`)**: 22 IRC road signs, 8 road surface markings (lines, yellow box, rumble strips, cat's-eyes), and 16 animated motorcycle group hand signals.
- **Pre-Trip Vehicle Safety Checklist**: Interactive 60-second check before starting a Bike/Scooter or Car/SUV trip.
- **Road Report & Citizen Rights (`#/report`)**: Authority finder (Traffic Police, Municipal Corp, State PWD/DRSC, NHAI `1033`, CPGRAMS), state grievance portals, geolocation camera apps, GPS pin helper, and formal complaint draft builder.
- **State-Wise & National Helplines**: Click-to-call emergency & traffic numbers (`112`, `1033`, `108`, `1073`, and state traffic control rooms).
- **Generic Scenario Player (`ScenarioPlayer`)**:
  - **Both Views / Top-Down / Driver Front View** switcher: synchronized bird's-eye road scene + Indian Right-Hand-Drive (RHD) windshield POV with steering wheel, ORVM side-mirror alerts, and perspective vehicles/props.
  - Working blinking left, right, and hazard indicators + rear brake lights + headlights.
  - **Right way / Wrong way** toggle comparing both outcomes.
  - **Play, Pause, Replay**, timeline scrubber, and clickable **step-by-step captions** (`aria-live="polite"`).
  - Plain 1–2 sentence **Golden Rule** callout and a **3-question quiz** at the end of every lesson.

---

## Folder Structure

```text
src/
  components/
    course/
      ModuleCard.tsx          # Course module card & lesson checklist
      ProgressTracker.tsx     # Overall driving class completion bar
      ScenarioCard.tsx        # Home page scenario card with SVG thumbnail
    layout/
      Header.tsx              # Sticky navbar + EN/Tamil toggle
      Footer.tsx
      LanguageToggle.tsx
    scenario/
      QuizSection.tsx         # 3-question interactive quiz + score saver
      RoadCanvas.tsx          # Top-down SVG road layouts (2-lane, 4-lane, 6-lane)
      ScenarioPlayer.tsx      # Generic JSON-driven animation player
      ScenarioThumbnail.tsx   # Static mid-scene SVG preview for cards
      VehicleSvg.tsx          # Top-down vehicles with blinking indicators & brake lights
  context/
    AppContext.tsx            # Language ('en' | 'ta') and localStorage progress state
  data/
    i18n.ts                   # UI labels in English & Tamil
    modules.ts                # Metadata for all 9 course modules
    scenarios/
      index.ts                # Imports and exports all JSON scenarios
      lane-discipline/        # Module 1 JSON scenarios
  pages/
    HomePage.tsx
    CoursePage.tsx
    ScenarioPage.tsx
  types/
    scenario.ts               # TypeScript schema for ScenarioData JSON files
  utils/
    interpolation.ts          # Keyframe & active-step interpolation utilities
```

---

## How to Add a New Scenario

Every lesson is driven by a single declarative JSON file—no custom animation code required.

### 1. Create the JSON file

Add a new file inside `src/data/scenarios/<module-id>/<scenario-id>.json` matching `ScenarioData` in `src/types/scenario.ts`:

```json
{
  "id": "my-new-scenario",
  "moduleId": "lane-discipline",
  "order": 7,
  "title": {
    "en": "Short English Title",
    "ta": "தமிழ் தலைப்பு"
  },
  "category": {
    "en": "Lane Discipline",
    "ta": "வழித்தட ஒழுங்கு"
  },
  "estimatedMinutes": 3,
  "rule": {
    "en": "One or two plain sentences stating the golden rule.",
    "ta": "முக்கிய விதியை விளக்கும் ஒன்று அல்லது இரண்டு எளிய வாக்கியங்கள்."
  },
  "road": {
    "type": "four-lane-divided",
    "scenery": "highway",
    "laneLabels": [
      { "y": 102, "text": { "en": "Left Lane", "ta": "இடது வழித்தடம்" } }
    ]
  },
  "rightWay": {
    "duration": 8,
    "summary": { "en": "...", "ta": "..." },
    "vehicles": [
      {
        "id": "hero",
        "type": "car",
        "isHero": true,
        "label": { "en": "You", "ta": "நீங்கள்" },
        "keyframes": [
          { "time": 0, "x": 80, "y": 102, "angle": 0, "indicator": "none" },
          { "time": 3, "x": 300, "y": 102, "angle": 0, "indicator": "right" },
          { "time": 6, "x": 520, "y": 158, "angle": 9, "indicator": "none" },
          { "time": 8, "x": 740, "y": 158, "angle": 0, "indicator": "none" }
        ]
      }
    ],
    "steps": [
      {
        "id": "s1",
        "startTime": 0,
        "endTime": 4,
        "caption": { "en": "Step 1 description...", "ta": "படி 1 விளக்கம்..." },
        "callout": {
          "x": 300,
          "y": 65,
          "text": { "en": "Signal Early ✓", "ta": "முன்கூட்டியே இண்டிகேட்டர் ✓" },
          "tone": "good"
        }
      }
    ]
  },
  "wrongWay": {
    "duration": 8,
    "summary": { "en": "...", "ta": "..." },
    "vehicles": [],
    "steps": []
  },
  "quiz": [
    {
      "id": "q1",
      "question": { "en": "...", "ta": "..." },
      "options": [
        { "en": "Option A", "ta": "விருப்பம் A" },
        { "en": "Option B", "ta": "விருப்பம் B" },
        { "en": "Option C", "ta": "விருப்பம் C" }
      ],
      "correctIndex": 0,
      "explanation": { "en": "...", "ta": "..." }
    }
  ]
}
```

### 2. Coordinate & Left-Hand Driving Guide (`800 × 420` SVG)

When vehicles travel **Left → Right** (`angle: 0`):
- **Left** is **Up** (smaller `y`), **Right** is **Down** (larger `y`).
- Moving toward smaller `y` uses `indicator: "left"` and a slight negative angle (e.g., `-9`).
- Moving toward larger `y` uses `indicator: "right"` and a slight positive angle (e.g., `+9`).
- Oncoming vehicles travelling **Right → Left** use `angle: 180`.

Built-in lane center `y` coordinates by `road.type`:
- `two-lane`: Eastbound `y = 165`, Westbound `y = 255`.
- `four-lane-divided`: Eastbound Left `y = 102`, Eastbound Right `y = 158`, Westbound Right `y = 262`, Westbound Left `y = 318`.
- `six-lane-highway`: Eastbound Left (Slow/Heavy) `y = 97`, Middle (Cruise) `y = 172`, Right (Overtake) `y = 247`.

Supported `vehicle.type` values: `"car"`, `"suv"`, `"truck"`, `"bus"`, `"auto"`, `"bike"`.
Supported `indicator` values: `"none"`, `"left"`, `"right"`, `"hazard"`.

### 3. Register the JSON file

1. Import and add it to the `SCENARIOS` array in `src/data/scenarios/index.ts`.
2. If you are activating a new module, update that module's `status` from `"coming-soon"` to `"available"` in `src/data/modules.ts`.

---

## Scripts

```bash
npm install
npm run dev      # Start local Vite dev server
npm test         # Run unit & schema validation tests
npm run build    # Type-check and build for production
```
