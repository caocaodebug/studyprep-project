# Comprehensive Application Blueprint & Specification
**Bilingual Cambodian Grade 12 (BACII) Study Sanctuary Web Application**

> **Builder Prompt Directive (Interface & Layout Mandate):**
> Use this entire document as the single-source specification to build a complete, production-ready web application from scratch.
> - **Visual & Interface Aesthetic:** Design an original **cozy-lofty-mystery air vibe game interface** — elevated sanctuary atmosphere, airy atmospheric depth, smooth game-inspired tactile cards, subtle celestial/horizon mist & particle ambiance, harmonic sound chimes, and crisp readability for both **Khmer (`ភាសាខ្មែរ`)** and **English**, with **all mathematical, physics, chemical, and biological notation rendered cleanly in KaTeX (`$...$` / `$$...$$`) everywhere** (static content, UI cards, charts, inputs/outputs, and AI responses). Provide **4 user-switchable atmospheric themes (2 bright/medium-bright + 2 dark)** plus **4 font-size levels (`small`, `normal`, `large`, `xlarge`)**.
> - **Layout Mandate:** Preserve the **exact structural layout, navigation flow, spatial hierarchy, and interaction architecture** specified below across every screen, portal, overlay, drawer, and sub-tab.

---

## 1. Core Concept & Global Architecture

### 1.1 Product Purpose
An AI-assisted, curriculum-faithful Grade 12 Cambodian National Examination (**BACII / បាក់ឌុប**) preparation hub tailored to MoEYS standards, combining structured lesson & formula study, curated Cambodian video classrooms, a step-by-step AI exercise solver with 2D interactive math graphing, printable A4 mock examinations (with Khmer essay AI grading), attendance-based study streak tracking, monthly School-vs-Mock progress analytics, a Pomodoro Focus Room with local soundscapes, and a Scholarship Exploration preview portal.

### 1.2 Core Technical Stack
- **Frontend:** React 19 + TypeScript (Vite SPA) + Tailwind CSS (`@import "tailwindcss";`)
- **Typography & Math:** Google Fonts / Khmer OS Siemreap & Preah Vihear (headings) + **KaTeX** (`katex`) universal renderer across every component
- **Icons & Motion:** `lucide-react` + lightweight CSS/GPU compositor animations (`motion` / CSS keyframes, `prefers-reduced-motion` aware)
- **Backend Proxy (`server.ts`, Port 3000):** Express + `tsx` serving Vite middlewares in development and `dist/` static build in production; holds server-side `GEMINI_API_KEY` (`@google/genai`) so no AI keys are ever exposed to the browser
- **Persistence:** Dual-mode **LocalStorage (guest/offline instant use)** + optional **Firebase Auth (Google Sign-In) + Cloud Firestore + Firebase Storage** cross-device sync
- **Zero-Network Audio:** Browser-native Web Audio API synthesis for both UI chimes and ambient study room soundscapes

---

## 2. Structural Layout & Entry Flow

### 2.1 Application Shell Hierarchy
1. **Background Atmospheric Layer (`ThemeAtmosphere` + `PointerFX`)**: Full-viewport fixed `pointer-events-none` ambient particle & horizon mist canvas + optional desktop compositor-only cursor aura (disabled automatically on touch/`pointer: coarse` and `prefers-reduced-motion`).
2. **Stage 1 — Initial Boot Load Screen (`BootLoadScreen`)**:
   - Fullscreen fixed overlay displayed on initial launch for **~1.45 seconds** with an eased loading bar (`8% → 100%`).
   - Showcases a randomized **KaTeX crest identity card** on each load (e.g., Euler Identity $e^{i\pi}+1=0$, $\lim_{x\to 0}\frac{\sin x}{x}=1$, Gibbs Free Energy $\Delta G = \Delta H - T\Delta S$, Simple Harmonic Wave $u(t)=A\cos(\omega t+\varphi)$).
   - Supports immediate skip via **Continue / Enter** button or keyboard **`Enter` / `Escape` / `Space`**.
3. **Stage 2 — Full-Screen Game Menu Title Overlay (`GameMenuIntro`)**:
   - Pops in over the **blurred (`blur-[5px] scale-[0.985]`) live background website** (immersive game-menu dashboard title screen).
   - **Three internal menu states:**
     - **`main` View (Asymmetric 2-Column Split Layout):**
       - *Top Strip:* Streak & today's scheduled subjects status indicator + Chime audio mute toggle (`Chimes On/Muted`) + Quick Theme Cycler button (cycles across all 4 themes live).
       - *Left Column:* Active **Bookmark Save Slot 1 card** showing last studied subject, lesson title, formula slide `#index`, timestamp, and a crisp resume/panoramic backdrop frame.
       - *Right Column:* Bilingual sanctuary crest title + inline **KaTeX Focus Motto preview** + interactive **5-item vertical game-menu button stack**:
         1. `CONTINUE STUDYING` (resumes saved Slot 1 lesson/formula directly) or `ENTER SANCTUARY` (opens Study if no slot yet)
         2. `LOAD STUDY SLOT (x/4)` (switches to `'slots'` view)
         3. `SPECIAL FEATURES` (switches to `'features'` view)
         4. `ATMOSPHERE & SETTINGS` (opens global Settings modal)
         5. `ENTER MAIN HUB` (dismisses overlay to Dashboard)
       - *Keyboard Shortcuts:* `Enter` triggers Primary Continue/Enter; `Escape` steps back from subviews or dismisses overlay.
     - **`slots` View (4 Persistent Bookmark Slots):**
       - Displays Slots `1..4` stored in `localStorage` (`study_master_save_slots_v1`).
       - Active occupied slots display subject icon/tag, bilingual lesson title, `#slide` index, saved timestamp, plus `COPY` (duplicates into next free slot `2..4`) and `DELETE` actions.
       - Clicking an **Empty Slot** jumps straight into Study to initialize a new study bookmark.
     - **`features` View (6 Alternating Feature Showcase Ribbons):**
       - Displays 6 alternating notched ribbon banners giving 1-click direct launch into:
         1. **AI Mock Exam Room (A4 Printable)** → `bacii` / `exam`
         2. **Video Classroom (Verified YouTube)** → `bacii` / `video`
         3. **Progress & School Comparison** → `bacii` / `progress`
         4. **AI Exercise Helper + Math Graphing** → `bacii` / `helper`
         5. **Cozy Focus Room (Pomodoro + Audio)** → toggles `studyRoomOpen` + enters Dashboard
         6. **Pocket Formula Compass Drawer** → opens global slide-over Formula Compass
4. **Stage 3 — Main Workspace Shell (Sticky Top Bar + Main Canvas + Floating Bottom Dock + Footer):**
   - **Sticky Top Navbar (`Navbar`):**
     - Left: **Brand Emblem** button (navigates to Dashboard; **Hidden Feature:** clicking the Brand Emblem while already on the Dashboard re-opens the `GameMenuIntro` Title Overlay!).
     - Right Utility Controls:
       - **Daily Attendance / Streak Pill:** Live indicator (`Active / Total 30m` progress + Streak `Xd` + check icon when `'present'`). Clicking jumps directly to the BACII `Progress` tab.
       - **Focus Room Toggle Button:** Opens/closes the floating Cozy Focus Room panel.
       - **Language Switcher:** Instant toggle between `ខ្មែរ` (`km`, default) and `EN` (`en`).
       - **Pocket Formula Compass Trigger:** Opens the right-hand Formula Compass drawer.
       - **Settings Gear Button:** Opens Profile, Theme, Mist/Wind, Chime & Font Size modal.
       - **Account / Auth Trigger:** Shows signed-in user avatar + first name (or Sign-In with Google trigger opening `AuthModal`).
   - **Main Content Stage:** Switches cleanly across active Portals (`dashboard`, `bacii`, `scholarship`).
   - **Floating Fixed Bottom Navigation Dock (`BottomNavDock`):**
     - Always accessible at bottom center (`print:hidden`), housing **7 top-level destinations**:
       1. `Home` → Dashboard Portal
       2. `Schedule` → BACII Portal (`schedule` tab)
       3. `Lesson` → BACII Portal (`study` tab)
       4. `Video` → BACII Portal (`video` tab)
       5. `Exercise` → BACII Portal (`helper` tab)
       6. `Exam` → BACII Portal (`exam` tab)
       7. `Progress` → BACII Portal (`progress` tab)
     - Clicking any BACII sub-tab switches both `currentPortal = 'bacii'` and `activeBaciiTab`, plays a soft tab chime, and smoothly scrolls to top.
   - **Footer (`Footer`):** Compact footer with brand signature, quick links (`Dashboard`, `BACII Study`, `Scholarships DEMO`, `Formula Compass`, `Notify @ Launch`, `Settings`), and an inline Chimes audio toggle.

---

## 3. Portals & Feature Specifications

### 3.1 Dashboard Portal (`DashboardView`)
Arranged from top to bottom in 4 structured bands:
1. **Top Hero Grid (12-column asymmetric split):**
   - **Left Hero Intention Card:**
     - School name + current date + active Streak counter.
     - **Interactive Inline "Today's Focus Intention" Editor** (`localStorage`: `study_master_intention_v1`): Clicking edit opens an input to write a personal daily study target; saves persistently across reloads.
     - **Interactive KaTeX Motto Cycler:** Displays 1 of 5 motivational math/science equations (`MOTTO_POOL`: effort limit, Gibbs spontaneity, mass-energy consistency, focus integral, Euler's identity) with a Cycle Next button (`shuffle/refresh`).
     - Interactive Action Bar showing current daily target & a circular jump arrow button opening the active Study Lesson.
   - **Right Stepped Countdown & Presence Ledger:**
     - **Live 1-Second Ticking BACII Exam Countdown:** Targets August 2026 national exam date (`Days : Hours : Mins : Secs`).
     - **Daily Focus Minutes & Attendance Progress Bars:** Shows `studyMinutesToday / studyGoalMinutes` and live presence timer toward the `30:00` attendance mark + upcoming subject cutoff time.
     - **Quick Telemetry Summary:** Latest School Monthly Score `%`, Total Mock Exams Completed, and direct buttons to enter BACII Portal or view Full Progress.
2. **Sanctuary Portals (3 Horizontal Stacked Notched Ribbon Banners):**
   - **BACII Study Master** (`Active Core` → enters BACII Portal)
   - **Scholarship Exploration Portal** (`DEMO` badge → opens Scholarship Portal view)
   - **Cozy Focus Room** (`Active Timer / Ambient` → toggles Focus Room panel)
3. **6 Core Subjects Grid (3×2 on desktop):**
   - Cards for **Mathematics, Physics, Chemistry, Biology, Khmer Literature, English**.
   - Each card displays Subject Icon, Code, Coefficient (`Coeff 4/3/2`), Exam Time (`140m / 80m / 50m`), high-yield topic tags (KaTeX-safe), lesson completion ratio + progress bar, and a circular launch button jumping directly into that subject inside the Study tab.
4. **Bottom Mock Exam Chamber Banner:**
   - Full-width spotlight strip launching directly into the `Exam` tab.

---

### 3.2 BACII Study Master Portal (`BaciiPortalView` — 6 Sub-Tabs)
Top compact status bar shows current sub-tab title + Today's scheduled subjects reminder (or active School Exam Mode banner). Inside the portal, **6 distinct tabs** operate cleanly:

#### Tab 1: `Schedule` (`ScheduleOverviewTab`)
- **Weekly Timetable Engine:**
  - **Weekdays (Mon–Fri):** Two evening study blocks per day.
    - *Monday:* `19:00–20:15` Math | `20:40–21:55` Chemistry
    - *Tuesday:* `19:00–20:15` Biology | `20:40–21:55` Physics
    - *Wednesday:* `19:00–20:15` Math | `20:40–21:55` Khmer
    - *Thursday:* `19:00–20:15` Chemistry | `20:40–21:55` English
    - *Friday:* `19:00–20:15` Math | `20:40–21:55` Physics
  - **Weekend Exam Days:**
    - *Saturday:* Mock Exam Day — `Math, Chemistry, Physics` (cutoff `07:30`)
    - *Sunday:* Mock Exam Day — `Biology, Khmer, English` (cutoff `07:30`)
- **Today's Study Banner:** Highlights today's day name, whether Exam Day, scheduled subjects, or active School Exam Override, with direct 1-click jump buttons to Study or Exam.
- **Two Switchable Schedule Modes (Persisted to LocalStorage + Firestore `preferences/schedule`):**
  1. **Normal Schedule Mode (Weekday Time Customizer):**
     - Per-day inline slot editor (`Monday` through `Friday`).
     - **Hard Business Rules (`validateNormalDaySlots`):**
       - Assigned subjects in each slot are **strictly locked** (students cannot swap subjects out of their balanced week).
       - Minimum **30 minutes** duration per study slot (`end > start` and `>= 30m`).
       - Time windows on the same day **cannot overlap**.
     - Includes a **Swap Slot Order** button (flips Slot 1 and Slot 2 labels/subjects while keeping chronologically valid times) and **Reset Default Times** action.
  2. **School Exam Mode (Temporary Focus Override):**
     - Toggleable override (`enabled: true/false`) without deleting saved `normalWeekdays`.
     - Selects **1 Focus Subject**, **Specific Lesson** (`'all'` or any `StudyLesson.id` from that subject), **Custom Time Window** (`startTime`–`endTime`, validated `>= 30m`), and an optional **Exam Reminder Note** (up to 300 chars).
     - Overrides weekday attendance cutoff & active today highlight while enabled, and provides quick jump links to Study that focused lesson or open Exercise Helper.

#### Tab 2: `Lesson` / `Study` (`StudyTab` + `SubjectLessonPicker` + `PersonalFormulasCard`)
- **Strict 2-Step Full-Page Selection Flow (NO inline subject accordions stretching sibling cards):**
  - **Page 1 — Subject Selector:** 6 equal-height cards showing subject description, today's scheduled indicator badge, `studied / total` progress bar, and total formula count.
  - **Page 2 — Dedicated Lesson Selector:** Top back button + Selected Subject Banner + **Math Branch Filter** (`All Lessons` / `Algebra` / `Geometry`) when Math is selected + numbered lesson cards (`01, 02...`) showing chapter, title, formula count, and studied checkmark.
- **Page 3 — Focused Single-Lesson Reader:**
  - *Action Toolbar:* `← Lessons` (back to Page 2), `Subjects` (back to Page 1), Subject indicator, Quick Lesson `<select>` switcher dropdown, and **`Lesson Video`** deep-link button (sets `focusedLessonId` and opens `VideoTab` directly on that lesson!).
  - *Lesson Crest Header:* Chapter + verified PDF filename & page numbers, **`Mark as Studied`** toggle button, bilingual overview, external Original PDF link (when present), and **Verified Source PDF Notes & Errata** callout box (when `sourceAnomalies` exists).
  - *Unified Formula Slide Cards (Official + Personal Merged Seamlessly):*
    - Toggle between **`Slide Cards (1-by-1)`** and **`All List`** view.
    - Quick numbered slide jump strip (distinguishing student Personal Formula slides with accent styling + direct inline Edit / Delete buttons).
    - **Auto-Bookmarking (`useEffect`):** Actively reading a formula slide automatically updates **Bookmark Save Slot 1** (`subjectId`, `lessonId`, `titleKm/En`, `formulaIndex`).
    - Displays formula KaTeX block, bilingual explanation, `howItWorks`, variable breakdown grid (`symbol = meaning (unit)`), and `sourceNote`.
    - **3 Static BACII Practice Examples Embedded on Every Official STEM Formula Slide (56 formulas × 3 tiers = 168 curriculum exercises; NO AI Lesson Exercise Generator):**
      1. **Tier 1 — Easy Direct Formula (`directExercise`):** Straightforward plug-and-solve application.
      2. **Tier 2 — Medium Untold Rule Connection (`mediumExercise`):** Combines the formula with implicit prerequisite identities/conservation rules.
      3. **Tier 3 — Hard Concurrent BACII Synthesis (`criticalExercise`):** Multi-rule exam-caliber synthesis problem.
      - Each example features collapsible bilingual **Step-by-Step KaTeX Solutions** + Answer key.
  - *Lesson Prose Sections (when present):*
    - **Summary Notes & Key Concepts** (`summaryNotes` bullet blocks)
    - **Shortcuts, Tips & Tricks** (`tipsAndTricksKm/En`)
    - **BACII Exam Strategies** (`examStrategiesKm/En`)
    - **Reference Tables** (KaTeX-rendered tabular data)
    - **Static Lesson Exercises** (if `lesson.exercises` populated)
  - *Personal Formula Composer (`PersonalFormulasCard`):*
    - Plain-text input bar where a student types any formula (e.g. `PV = nRT`, `pH = -log[H3O+]`, `lim (x->0) sin(x)/x = 1`).
    - Sends to `/api/ai/personal-formula` → returns bilingual title, normalized KaTeX (`$$...$$`), meaning, how-it-works, and variable table.
    - Renders **Live Editable Preview** (edit title, LaTeX, meanings before saving) → saves to state + Firestore `personalFormulas` and immediately injects as an official slide into the lesson + indexes inside Pocket Formula Compass. Supports Edit, Re-Parse with AI, and Delete.

#### Tab 3: `Video` (`VideoTab`)
- Uses the same **2-Step `SubjectLessonPicker`** (Page 1 Subject → Page 2 Lesson) plus supports incoming `focusedLessonId` deep links from `StudyTab`.
- **Classroom Search & Filter Controls:**
  - *Mode Toggle:* **`Single Video`** (`video`) vs **`Full Lesson Playlist`** (`playlist`)
  - *Keyword Prefix Selector:* `Both (បាក់ឌុប + ថ្នាក់ទី១២)` | `បាក់ឌុប (BACII)` | `ថ្នាក់ទី១២ (Grade 12)`
  - *Part / Episode Filter:* Quick buttons (`All Parts`, `Part 1..5`) + **Custom Part Number (`#1–50`)** input with **Prev Part (`-1`) / Next Part (`+1`)** steppers + Clear Filter (`×`).
  - *Custom Free Search Override:* Expandable search bar letting the student type any exact YouTube query in Khmer or English (bypasses auto-generated lesson query while still verifying embeds).
  - *Manual Refresh Button:* Forces fresh YouTube lookup bypassing local cache.
- **Responsive 16:9 Embedded Player & Metadata:**
  - Embedded `https://www.youtube.com/embed/...` player, channel name, **Trusted Cambodian Education Channel Badge** (`MoEYS`, `STARTUP`, `STEM`, `E-School Cambodia`, `Kim Rachana`, `Khmer Academy`, `Sala Digital`, etc.), relevance summary, direct external `Watch on YouTube` link, and **3 Alternative Video Switcher Cards** with thumbnails.
  - Client cache in `localStorage` (`bacii_master_lesson_videos_v1`) + server-side in-memory cache (`lessonVideoCache`).

#### Tab 4: `Exercise Helper` (`ExerciseHelperTab`)
- **AI Step-by-Step Solver:**
  - Subject selector (`Auto-Detect` or any of the 6 subjects).
  - Multi-line problem input + **3 Quick KaTeX Sample Presets** (Complex Roots, RLC Circuit Resonance, Chemical Equilibrium $K_c$).
  - Calls `/api/ai/exercise-helper` → returns `detectedTopicKm/En`, **2–5 essential KaTeX reasoning steps** (`essentialStepsKm/En`), `finalAnswerKm/En`, and optional `graphSpec`.
  - **Strict Graph Domain Guard:** Interactive **`Reveal Graph`** (`GraphRevealModal`) button is rendered **exclusively** when the exercise involves Mathematics (`subjectHint === 'math'` or `detectedTopic` matches Math keywords); Physics/Chemistry/Biology/Khmer/English answers never trigger math graph modals.
- **Persistent Solved Archive:**
  - Retains up to **40 recent solved exercises** (`helperItems`), synced to Firestore (`helperHistory`), expandable/clickable to inspect steps or delete/clear history.

#### Tab 5: `Exam` (`ExamTab`)
- **Open Access:** Immediately unlocked on every day of the week (no schedule lock).
- **2-Step Exam Configuration Blueprint:**
  - **Page 1 — Select Subjects (Multi-Select Queue):** Select 1 to 6 subjects in custom order. Whenever `khmer` is selected, reveals an Essay Type toggle: **`Discussion Essay (ពិភាក្សា)`** vs **`Explanatory Essay (ពន្យល់)`**.
  - **Page 2 — Choose Specific Lessons per Subject:** For each queued subject, select individual lessons (`Select All` / `Clear` helpers + chapter/category tags + total time estimate & A4 Plan Blueprint summary showing exercise count & point scale per subject).
- **Subject-Authentic Paper Rules (Written MoEYS Format — Zero Multiple-Choice Bubbles):**
  - **Mathematics (`125 pts`, `140m`):** Strictly **8 multi-stage exercises** (`Easy` >= 2 stages; `Medium`/`Hard` 3–5 stages; server auto-repair pass guarantees count & stage adherence). Includes **1–2 interactive function curve `graphSpec` items** with clickable `Reveal Graph` modal. Limits evaluating to $e$ or $e^{ax}$ are strictly forbidden.
  - **Physics / Chemistry / Biology (`75 pts`, `80m`):** Strictly **5 interconnected multi-stage exercises** (3–5 sequential stages each).
  - **Khmer (`75 pts`, `80m`):** Strictly **1 Essay Prompt only** (0 questions in Part I/II). Includes an interactive **Write or Paste Your Khmer Essay Response** workspace (live word & character counter) wired to **`Evaluate Essay with AI Rubric`** (`/api/ai/grade-khmer-essay`) evaluating Introduction, Body, Conclusion, Strengths & Improvements, automatically populating the suggested `0–75` score.
  - **English (`50 pts`, `50m`):** Written BACII format — 3 Double-Stage Questions (20 pts) + 3 Multi-Stage Exercises (30 pts) focusing on Tenses, Conditionals, Passive Voice, Reported Speech, Transformations, and Cloze/Reading.
- **Live A4 Printable Chamber:**
  - Live countdown timer (`MM:SS` formatted), **Zoom toolbar** (`60%, 75%, 90%, 100%, 115%, 130%`), `Show/Hide Answer Key` toggle, and `Print / Save PDF A4` (`window.print()` with `.print:hidden` controls & clean `.a4-paper-sheet` MoEYS header styling).
  - Self-Grading Workflow: When `Show Answer Key` is toggled on, checkboxes appear beside every Part I & Part II stage, letting students self-score stage-by-stage or type a custom manual score (`0..totalPoints`).
  - Finishing submits & calculates BACII Grade (`A >=90%, B >=80%, C >=70%, D >=60%, E >=50%, F <50%`), saves permanently to `examResults` (Firestore + state), and—if more subjects remain in the queue—gates advancement behind an **explicit User Approval button** (`Approve & Move to Next Subject`).

#### Tab 6: `Progress` (`ProgressTab`)
A 5-section **BACII Readiness Command Center**:
1. **Command Hero Card:**
   - Top bar with Academic Cycle indicator + interactive **Target Grade Selector (`A / B / C` mapped to `90% / 80% / 70%`)**.
   - **SVG Circular Curriculum Mastery Ring** showing overall `%` completed + exact `done / total` lessons + Readiness Status gap (`+X% above` or `X% below Target`) + saved Personal Formulas count.
   - **4 Telemetry KPI Tiles:** Latest School Score (with delta vs previous recorded month), Mock Exam Average (with exam count), Study Streak (`Xd` + today's presence status), and Today's Focus (`studyMinutesToday / studyGoalMinutes` progress bar).
2. **6-Subject Mastery Grid:** Displays all 6 subjects with icon, `done/total` lessons, personal formula count, progress bar, mock exam avg, next unstudied lesson label, and direct 1-click **`Lessons`** and **`Exam`** quick-jump buttons.
3. **Monthly School vs Mock Exam Trajectory:**
   - **Interactive SVG Grouped Bar Chart** (`School %` vs `Mock Avg %`) across monthly rows (`2026-09` through `2026-12`+) with dashed Target Benchmark horizontal line and hover highlight states.
   - **Inline Editable Monthly Score Ledger:** Numeric `%` input (`0–100`, 2 decimals) + Save button per month (`updateSchoolResult`), computing `delta = Mock Avg - School %` automatically (skipping comparison on `2026-09` & `2026-10` marked as Baseline months).
4. **Daily Study Presence Tracker (`> 30 min = Present`):**
   - Live `MM:SS / 30:00` bar + Next Subject Cutoff label (`labelKm/En` + `HH:MM`) + 7-day Recent Attendance Grid (`Present`, `Absent`, `Pending` + logged minutes).
5. **Filterable Permanent Exam Archive:** Filter pills (`All` + each subject) + numbered historical exam list showing Subject, BACII Grade, Month, Duration, Score `earned/total (%)`, and expandable bilingual feedback panel.

---

### 3.3 Scholarship Portal (`ScholarshipPortalView`, Demo Preview + `ScholarshipPortalModal`)
- Accessible from Dashboard ribbon & Footer (`DEMO PREVIEW` badge; planned full interactive launch January 2027).
- Features 5 dedicated sub-pages inside an overview-preserving container:
  1. **Overview:** Launch countdown strip + key program highlights + waitlist notification CTA.
  2. **Programs Directory (8 Global & National Scholarships):** Includes *MEXT (Japan)*, *GKS (South Korea)*, *CSC (China)*, *Chevening / UK Pathways*, *ASEAN / Singapore Undergraduate*, *Stipendium Hungaricum*, *Australia Awards*, and *Samdech Techo National BACII Scholars*. Interactive filters for **Region (`All`, `Asia`, `Europe`, `Global`)** and **`Fully Funded Only`** toggle + expandable card details & deadline timeline.
  3. **Chronological Timeline Roadmap (2026–2028):** 6-stage milestone pathway from Grade 12 BACII preparation through language testing, SOP drafting, submissions, interviews, and departure.
  4. **Prep Hub:** Standardized exam targets (`IELTS 6.5–7.5`, `TOPIK 4–6`, `HSK 4–5`, `JLPT N2/N3`), 6-step Statement of Purpose (SOP) structure guide, and **4 Interactive 3D Flip-Card Interview Q&As**.
  5. **Application Tracker Preview:** 5-column mock Kanban board (`Saved`, `Drafting`, `Documents Ready`, `Submitted`, `Interview/Result`).
- **`ScholarshipPortalModal`:** Overlay preview highlighting launch timeline + upcoming scholarships + Waitlist Email Subscription form.

---

### 3.4 Cozy Focus Room (`CozyStudyRoomWidget`)
Toggleable sanctuary widget (fixed drawer/overlay panel):
- **Pomodoro Timer:** Dual mode toggle (`25m Focus` vs `5m Break`), Play/Pause/Reset controls. Completing a 25-minute Focus session automatically triggers harmonic completion chimes and increments `studyMinutesToday += 25` (persisted to Firestore/localStorage).
- **Breath Halo:** Subtle pulsing ambient ring synchronized when timer is actively running.
- **Focus Curtain Dimmer:** Toggleable dark translucent veil dimming background distractions around the room/app.
- **Horizon Mist & Wind Presets:** 3 quick presets (`Still Dawn`, `Soft Breeze`, `Deep Mist`) adjusting global `--mist-opacity` and `--wind-speed` CSS variables in `study_master_sanctuary_prefs_v1`.
- **Web Audio Ambient Synthesizer (`cozyAudio`):** Zero-network procedural audio buffers:
  - `Window Rain` (lowpass filtered pink noise, 850Hz)
  - `Cafe Calm` (soft lowpass pink noise, 600Hz)
  - `Warm Fireplace` (bandpass brown noise + stochastic crackle pops, 320Hz)
  - `Forest Breeze` (light bandpass air noise, 1400Hz)
  - Real-time Master Volume slider (`0%–100%`).

---

### 3.5 Pocket Formula Compass Drawer (`FormulaPocketCompass`)
Accessible anytime via the top Navbar, Footer link, or Menu Features banner:
- Slide-over drawer with live **Instant Search** (`keyword / symbol / subject`), `Esc` to close, and **One-Click Copy LaTeX** button (`Copied!` toast).
- **2 Internal Tabs:**
  1. **`Core Constants` (7 Quick Reference Cards):** Curated Grade 12 MoEYS formulas & constants spanning Calculus/Complex Numbers, Kinematics/Thermodynamics ($R=8.314$, Boltzmann $k_B$, Carnot), Electromagnetism ($e=-N\frac{\Delta\Phi}{\Delta t}$, RLC $f_0$), Chemistry Equilibrium ($K_w=10^{-14}$), and DNA Genetics ($L = \frac{N}{2}\times 3.4\text{ \AA}$, $H=2A+3G$).
  2. **`Personal Formulas`:** Lists every user-saved Personal Formula across all lessons, displaying KaTeX expression, subject/lesson badge, and a **Deep-Link Jump button** that navigates straight to that exact lesson & opens the formula inside `StudyTab`.

---

## 4. Hidden Features, Engines & Technical Guarantees

### 4.1 Background Attendance-Style Streak Engine (`AppContext`)
- Runs a **1-second heartbeat timer** whenever the app is open (`activeSecondsToday`).
- Required threshold: **`1800 seconds` (30 active minutes)** per scheduled day.
- Dynamic Cutoff Resolver (`computeNextScheduledCutoff`):
  - Reads the student's saved `scheduleConfig`:
    - Weekdays with *School Exam Mode* ON → uses Exam Mode's `startTime`.
    - Normal Weekdays → uses the earliest slot's `startTime` (default `19:00`).
    - Saturday/Sunday → uses `07:30`.
- Transitions:
  - As soon as `activeSecondsToday >= 1800`, today's record marks `'present'` and `streakDays` increments (`+1`, avoiding double-increment on the same `dateKey`).
  - On midnight rollover or day-start initialization, if prior tracked date closed `'pending'` past cutoff without reaching 30 minutes, it marks `'absent'` and resets `streakDays = 0`.
- Keeps rolling history of recent daily records (`attendanceRecords`) synced to `/users/{uid}/attendance/{dateKey}`.

### 4.2 Hidden Navigation & Resilience Mechanics
- **Brand Re-Entry Trigger:** Clicking the Navbar Brand logo while already inside the Dashboard re-launches the `GameMenuIntro` title overlay so users can switch Bookmark Slots or view Features anytime.
- **Universal KaTeX Normalizer (`MathText`):**
  - `recoverLatexControlChars`: Repairs JSON-escaped backslash casualties where `\f`, `\b`, `\t`, `\r`, `\n` broke `\frac`, `\bar`, `\text`, `\tan`, `\times`, `\theta`, `\to`, `\right`, `\rho`, `\neq`, `\nabla`!
  - Converts `\[...\]` & `\(...\)` → `$$...$$` & `$...$`.
  - Protects existing `$...$`/`$$...$$` blocks before scanning unwrapped prose via balanced-delimiter analyzers (`wrapBareLatexSpans`, `wrapPlainEquations`, `wrapPlainChemistryTokens`, power/subscript token detectors).
  - Exports `toPlainText()` for places where HTML/KaTeX DOM cannot render (`<option>`, `title`, SVG `<text>`, `aria-label`).
- **Foreign Script Purity Sanitizer (Frontend & Backend):**
  - Automatically replaces accidental Hebrew `נפח` with `Volume (មាឌ)` and strips Hebrew (`\u0590-\u05FF`), Arabic (`\u0600-\u06FF`), and Cyrillic (`\u0400-\u04FF`) glyphs everywhere.
- **Interactive 2D Math Graph Modal (`GraphRevealModal`):**
  - Evaluates arbitrary JS math expressions (`curves[].expressionJs`) safely through a **strict token whitelist + `new Function`** (supports implicit multiplication `2x`, `ln()`, `sin()`, `cos()`, `tan()`, `exp()`, `sqrt()`, `abs()`, `pow()`, `PI`, `e`).
  - Splits SVG polylines cleanly across vertical asymptotes / domain singularities (`yCapLow/High` and large jump detection).
  - Renders vertical, horizontal, and oblique asymptotes (`y = ax + b`), thermodynamic segment arrows, shaded polygons, plotted key points, nice-step tick formatting, and responsive `<svg>` legend.
- **Auto-Sync Save Slots (`sanctuaryEffects.ts`):**
  - Slot 1 automatically stays synced whenever viewing any lesson/formula slide. Slots 2–4 act as manual duplicated bookmarks.
- **Legacy Data Migrations & Resets (`AppContext.tsx`):**
  - Automatically remaps legacy `math-derivatives` & `math-curve-sketching` IDs inside `completedLessons` & `personalFormulas` to `math-derivatives-in-action`.
  - Normalizes legacy Khmer exam scores recorded under old `100`-point scale down to official `75`-point MoEYS scale (`earnedPoints <= 75`, recomputed `baciiGrade`).
  - Remaps legacy theme identifiers onto the 4 active theme IDs (`aurora-dawn`, `blossom-dusk`, `midnight-nebula`, `emerald-tide`) and scrubs retired `'history'` subject artifacts.
  - Supports versioned progression reset via `PROGRESS_RESET_EPOCH` (`'2026-12-12-v1'`).
- **ErrorBoundary:** Top-level React error catcher displaying friendly bilingual recovery screen + reload button.

---

## 5. Complete Grade 12 Curriculum Inventory

Total static extracted MoEYS corpus: **34 official lessons** across **6 subjects**, including **56 official STEM formula cards** and **168 paired 3-tier static BACII formula exercises (`directExercise`, `mediumExercise`, `criticalExercise`)**, plus reference tables, source PDF links, verified errata notes, summary notes, tips, and exam strategies.

### 5.1 Mathematics (`math` — Coeff 4 · 140m · 125 pts) — 9 Lessons, 22 Formulas (×3 Tiers = 66 Exercises)
1. **Algebra (7 Lessons):**
   - `math-complex-numbers` — ចំនួនកុំផ្លិច / Complex Numbers (Algebraic, Trig, Moivre & Roots) *(4 formulas)*
   - `math-limits` — **លីមីត** / Limits *(3 formulas — strictly avoids any $e$ or $e^{ax}$ limit identities)*
   - `math-continuity` — ភាពជាប់នៃអនុគមន៍ / Continuity of Functions *(2 formulas)*
   - `math-derivatives-in-action` — អនុវត្តន៍ដេរីវេ / Derivate in-action *(3 formulas)*
   - `math-integrals` — អាំងតេក្រាល ក្រឡាផ្ទៃ និងមាឌវិល / Integration by Parts, Area & Volume *(2 formulas)*
   - `math-diffeq` — សមីការឌីផេរ៉ង់ស្យែលលំដាប់១ និងលំដាប់២ / 1st & 2nd Order Differential Equations *(2 formulas)*
   - `math-probability` — វិភាគបន្សំ និងប្រូបាប៊ីលីតេ / Combinatorics & Probability *(2 formulas)*
2. **Geometry (2 Lessons):**
   - `math-conics` — កោណិច៖ ប៉ារ៉ាបូល អេលីប និងអ៊ីពែបូល / Conic Sections *(2 formulas)*
   - `math-vectors-3d` — វ៉ិចទ័រក្នុងលំហ និងប្លង់ 3D / 3D Vectors, Cross Product, Volumes & Planes *(2 formulas)*

### 5.2 Physics (`physics` — Coeff 3 · 80m · 75 pts) — 10 Lessons, 17 Formulas (×3 Tiers = 51 Exercises)
- **Unit 1 · Thermodynamics (3 Lessons):**
  - `phys-kinetic-gas` (2 formulas)
  - `phys-first-law` (2 formulas)
  - `phys-heat-engines` (1 formula)
- **Unit 2 · Waves (3 Distinct Lessons):**
  - `phys-wave-superposition` — Wave Principle & Superposition (2 formulas)
  - `phys-wave-interference` — Wave Interference (2 formulas)
  - `phys-standing-waves` — Standing Waves & Harmonics (2 formulas)
- **Unit 3 · Electricity & Magnetism (4 Lessons):**
  - `phys-magnetic-field` — Magnetic Fields, Laplace & Lorentz Forces (2 formulas)
  - `phys-induction` — Electromagnetic Induction / Faraday & Lenz (1 formula)
  - `phys-self-induction` — Self-Induction & Magnetic Energy RL/LC (1 formula)
  - `phys-rlc-circuits` — AC RLC Circuits, Resonance & Transformers (2 formulas)

### 5.3 Chemistry (`chemistry` — Coeff 3 · 80m · 75 pts) — 8 Lessons, 12 Formulas (×3 Tiers = 36 Exercises) + 2 Reference Tables
- `chem-redox` (2 formulas), `chem-reaction-rate` (1 formula), `chem-kinetic-factors` (1 formula), `chem-acids-bases-ph` (2 formulas), `chem-titration` (1 formula + **Solubility Rules Table**), `chem-equilibrium` (2 formulas), `chem-esters-saponification` (2 formulas), `chem-amines-amino-acids` (1 formula + **Essential Amino Acids Reference Table**).

### 5.4 Biology (`biology` — Coeff 3 · 80m · 75 pts) — 3 Lessons, 5 Formulas (×3 Tiers = 15 Exercises)
Covers all 11 BACII DNA Genetics formulas:
- `bio-dna-structure` — DNA Length, Helical Turns & Molecular Mass (1 formula)
- `bio-dna-bonds-ratios` — Hydrogen Bonds, Covalent Bonds & Chargaff Base Ratios (2 formulas)
- `bio-dna-replication` — Semi-Conservative Replication ($2^n - 1$) & Free Nucleotides (2 formulas)

### 5.5 Khmer Literature (`khmer` — Coeff 4 · 80m · 75 pts) — 2 Lessons
- `khmer-essay-methodology` — Expository (`ពន្យល់`), Discussion (`ពិភាក្សា`) & Comparative Essay Methodology *(2 summary note sections)*
- `khmer-literature-summaries` — Khmer Literary Movements & Core Novels (*Tum Teav*, *Kulap Pailin*, *New Sun Over Old Earth*) *(2 summary note sections)*

### 5.6 English (`english` — Coeff 2 · 50m · 50 pts) — 2 Lessons
- `eng-grammar-tenses-conditionals` — Tenses, Conditionals (Types 0–3), Passive Voice & Reported Speech *(3 summary note sections)*
- `eng-bacii-exam-skills` — Cloze Reading, Word Forms & 50-Min Writing Structure *(2 summary note sections)*

---

## 6. Persistence & Firestore Schema

### 6.1 LocalStorage Keys (Instant Offline / Guest State)
- `study_master_profile_v1` — User preferences, streak, completedLessons, completedWarmups
- `study_master_personal_formulas_v1` — Custom parsed Personal Formulas
- `study_master_exam_results_v1` — Saved mock exam history
- `study_master_school_results_v1` — Monthly school scores (`2026-09`..`2026-12`)
- `study_master_schedule_config_v1` — Normal weekday slots + School Exam override
- `study_master_attendance_v1` — Rolling daily attendance logs
- `study_master_helper_history_v1` — Saved Exercise Helper solutions (max 40)
- `study_master_custom_files_v1` & `study_master_custom_lessons_v1` — Uploaded material lessons
- `study_master_save_slots_v1` — 4 Bookmark save slots
- `study_master_intention_v1` — Daily Focus Intention text + active motto index
- `study_master_sanctuary_prefs_v1` — Mist opacity, Wind drift speed, Chimes toggle
- `bacii_master_lesson_videos_v1` — Cached YouTube video candidates per lesson/part/mode

### 6.2 Cloud Firestore Collections & Security Rules
Strictly owner-scoped behind `request.auth != null && request.auth.token.email_verified == true && request.auth.uid == userId`:
- `/users/{userId}` — `UserProfile` (`email`, `name`, `school`, `stream`, `targetGrade`, `theme`, `fontSize`, `language`, `studyGoalMinutes`, `streakDays`, `completedLessons`, etc.)
- `/users/{userId}/personalFormulas/{formulaId}` — Structured `PersonalFormula`
- `/users/{userId}/examResults/{resultId}` — Immutable `ExamResultRecord`
- `/users/{userId}/schoolResults/{monthKey}` — Monthly comparison entries
- `/users/{userId}/customFiles/{fileId}` — Uploaded library files metadata
- `/users/{userId}/customLessons/{lessonId}` — Extracted custom lessons
- `/users/{userId}/helperHistory/{entryId}` — Exercise helper queries & steps
- `/users/{userId}/attendance/{dateKey}` — Daily 30-min attendance records
- `/users/{userId}/preferences/schedule` — `UserScheduleConfig` (`normalWeekdays` + `schoolExamMode`)

---

## 7. Backend API Contracts & AI Guardrails (`server.ts`)

### 7.1 Model & Resilience Pipeline
- **Primary Speed Model:** `gemini-3.5-flash-lite` (with `ThinkingLevel.MINIMAL` or `LOW` for fast structured extraction/exam generation)
- **Reasoning / Fallback Model:** `gemini-4-hydrogen` (`ThinkingLevel.LOW` or `MEDIUM` — never `MINIMAL`)
- **Tiered Auto-Retry (`generateContentResilient`):** Retries transient `503/429/500/404/TIMEOUT` across model/thinking tiers with bounded timeouts (`30s–65s`), strips Markdown code fences, auto-repairs single-backslash LaTeX escapes in JSON (`parseJsonSafe`), applies foreign-script sanitizer, and enforces:
  1. **Universal KaTeX (`$...$` / `$$...$$`)** on every formula, symbol, ion, and number with exponents.
  2. **Precision Rule:** Exact simplified fractions $\frac{a}{b}$, $\sqrt{k}$, $\pi$, $e$ in Math; at least **2 decimal places (`X.nm`)** whenever rounding decimals in Physics/Chem/Bio.
  3. **Strict Language Purity:** Strictly Khmer (`ភាសាខ្មែរ`) and English/Latin; zero Hebrew/Arabic/Cyrillic/CJK characters.

### 7.2 Server Endpoints Summary
| Method & Path | Purpose & Key Guarantees |
| :--- | :--- |
| `GET /api/health` | Runtime health check + verified API readiness |
| `POST /api/ai/lesson-video` | Queries YouTube HTML & verifies embeddability via oEmbed; supports `video` vs `playlist`, `partNumber` (`1..50`), keyword prefixes (`បាក់ឌុប`/`ថ្នាក់ទី១២`), `customQuery` override, and Trusted Cambodian Channel ranking; caches per key |
| `POST /api/ai/personal-formula` | Converts raw plain-text student input into KaTeX expression, bilingual title, meaning, usage, and variable breakdown |
| `POST /api/ai/exercise-helper` | Generates 2–5 KaTeX reasoning steps + final answer; conditionally generates validated `function_2d` `graphSpec` **only** for Math problems |
| `POST /api/ai/generate-exam` | Scans selected lesson formulas, Personal Formulas, notes & tables to generate subject-authentic A4 papers (Math 8 exercises + auto-repair + 1–2 graphs; Science 5 exercises; Khmer 1 essay; English written 50 pts); **forbids $e$-limits in Math** |
| `POST /api/ai/grade-khmer-essay` | Grades student Khmer `discussion` or `explanatory` essay (`0–75 pts`) against MoEYS Intro/Body/Conclusion rubric |
| `POST /api/library/upload` | Optional backend ingestion endpoint (`multer` 25MB max -> `/uploads`) converting uploaded PDFs/text/images into `CustomLibraryFile` + extracted `CustomStudyLesson` |
| `POST /api/ai/warmup` & `/api/ai/study-exercises` | Legacy/utility server AI JSON generators available on backend |

---

## 8. Global Settings & Accessibility Summary
- **Settings Modal (`SettingsModal`):**
  - 4 Font Sizes (`14px` Small, `15.5px` Normal, `17.5px` Large, `19.5px` XL)
  - 4 Selectable Themes (`2 Bright` + `2 Dark`)
  - Interactive Horizon Mist Opacity (`25%–100%`) & Wind Drift Speed (`0.5x–2.0x`) sliders
  - Harmonic Chimes Sound Toggle (`On / Muted`)
  - 5 Selectable Student Avatars + Name, School, Stream (`Science` / `Social`), Target Grade (`A / B / C`), Daily Goal Slider (`15–240 min`)
  - Google Account Sign-In / Sign-Out status panel
- **Accessibility & Print:**
  - Keyboard navigation (`Enter`, `Esc`, `Space` on boot/intro/modals)
  - Explicit Print stylesheets hiding chrome (`print:hidden`) so generated exams print cleanly on A4 paper
  - Full bilingual (`km` / `en`) live UI switching without page reload
