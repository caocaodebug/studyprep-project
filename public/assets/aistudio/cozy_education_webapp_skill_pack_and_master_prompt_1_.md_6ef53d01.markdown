# Cozy Game-Interface Education Webapp — Skill Pack & Master Build Prompt

**Target environment:** Google AI Studio  
**Product direction:** Cozy, lofty, immersive education platform with a chill game-interface feel  
**Primary goal:** Replace generic AI-generated UI with a coherent, polished, maintainable and mobile-first product.

> Star counts are approximate snapshots from surfaced GitHub listings and can change. Stars indicate popularity, not guaranteed quality. Check each repository's license, compatibility and current instructions before importing. Some links below are skill collections; others are supporting tools or engineering references rather than standalone `SKILL.md` files.

---

## A. Recommended skill and repository collection

### 1. Frontend design, UI/UX and architecture

| Priority | Repository | What to use it for |
|---|---|---|
| Essential | [anthropics/skills](https://github.com/anthropics/skills) — `frontend-design` (listed around 210k+ stars in a surfaced index) | Strong visual direction, typography, color, composition and avoiding generic template-like UI. |
| Essential | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (listed around 130k+) | Stronger visual taste, layout rhythm, spacing and intentional design decisions. |
| Essential | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) — `frontend-ui-engineering` (listed around 126k+) | Component architecture, responsive UI, accessibility and frontend engineering quality. |
| Essential | [vercel/agent-skills](https://github.com/vercel/agent-skills) — `web-design-guidelines` (listed around 36k+) | Review the finished interface for layout, accessibility, interaction and web-design quality. |
| Recommended | [emilkowalski/skills](https://github.com/emilkowalski/skills) — `emil-design-eng`, `apple-design` (listed around 67k+) | Micro-interactions, polished details, gestures and natural-feeling motion. |
| Recommended | [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) — `design-md` (listed around 18k+) | Establish a reusable design system and design rules. |
| Optional | [Dammyjay93/interface-design](https://github.com/Dammyjay93/interface-design) | Dashboard, settings and data-heavy product interfaces. |

**Suggested combination:** `frontend-design` + `taste-skill` + `frontend-ui-engineering` + `web-design-guidelines` + `design-md`.

### 2. Backend, document intelligence and storage

The intended workflow is: upload source files → parse/OCR → validate extracted content → structure it → store it → serve it to Lessons, Exercises and Exams.

| Repository / skill | What to use it for |
|---|---|
| [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) | Gemini API, SDK and model integration guidance. Particularly relevant to a Google AI environment. |
| [Stasensus/docs-to-rag](https://github.com/Stasensus/docs-to-rag) — `docs-to-rag` | PDF, scan, image and document ingestion into a searchable knowledge base. |
| [realraelrr/docling-skill](https://github.com/realraelrr/docling-skill) — `docling-skill` | Layout-aware document conversion and structured extraction. |
| [hec-ovi/ocr-skill](https://github.com/hec-ovi/ocr-skill) — `ocr` | OCR for scanned PDFs and screenshots, with paginated Markdown output. |
| [PeterHdd/agent-skills](https://github.com/PeterHdd/agent-skills) — `engineering-backend-architect` | Database schemas, API boundaries, caching, security and backend architecture. |
| [ericrisco/rsc-harness](https://github.com/ericrisco/rsc-harness) — `document-processing` | Document conversion and extraction workflows. |

**Important:** OCR and RAG are not the same thing. OCR extracts readable content. Structured extraction turns that content into validated educational records. Search/indexing makes it retrievable. Use only the parts the application actually needs.

### 3. Motion, animation, performance and planning

| Repository / resource | What to use it for |
|---|---|
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | Official GSAP agent skills for timelines, animation and scroll interactions. |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Interface motion, interaction polish and spring/gesture concepts. |
| [frankxai/awesome-motion-design-agent-skills](https://github.com/frankxai/awesome-motion-design-agent-skills) | Curated skills and references for GSAP, Motion, Rive, Lottie and animation QA. |
| [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) | Google’s documentation for Gemini CLI agent skills and workflows. |
| [adrielp/ai-engineering-harness](https://github.com/adrielp/ai-engineering-harness) — `create_plan` | A Gemini-oriented example of turning requests into actionable implementation plans. |

### 4. Useful install/discovery references

- [Vercel Skills CLI / skills ecosystem](https://github.com/vercel-labs/skills) — discover and install compatible skills where the target agent supports it.
- [Google Gemini CLI — Agent Skills documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md) — understand how Gemini CLI discovers and activates skills.
- [Google Gemini CLI — Creating Skills](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/creating-skills.md) — skill structure and authoring guidance.

**Google AI Studio compatibility note:** Google AI Studio Build mode, Gemini CLI, and other coding agents do not necessarily load skills in the same way. A repository containing `SKILL.md` is not automatically active just because its URL is mentioned. Add the actual skill files to the project's supported instruction/context mechanism, or explicitly provide their contents. If a skill is unavailable to the current environment, say so and apply the relevant principles without pretending it was loaded. Do not assume shell commands, MCP servers, external CLIs or local files are available unless the environment confirms it.

---

## B. Master prompt — paste into Google AI Studio

You are the lead product designer, senior frontend engineer, backend architect, document-processing engineer and performance specialist for this project. Build and improve the existing education webapp as a cohesive, production-minded product—not a generic AI-generated template.

**Use every relevant skill and project instruction that is actually available in this workspace**, including the uploaded/custom-instruction skills. Read and apply their guidance before implementation. Combine their strengths; resolve conflicts in favor of accessibility, security, maintainability, performance and the existing project constraints. Do not claim a skill was loaded if its contents are unavailable. Do not stop after planning: inspect the codebase, create a practical implementation checklist, implement the work in logical stages, run available checks, fix issues and continue until the requested scope is complete. Do not wait for approval at every small step. If a genuine blocker requires a decision or credential, explain it clearly and continue with independent work.

### Product identity and visual direction

Create a **cozy, lofty, calm and immersive game-inspired education interface**. It should feel like a polished learning world or relaxing game hub—not a casino, not a childish toy, and not a generic admin dashboard. Use warm, comfortable colors, thoughtful contrast, distinctive typography, layered surfaces, tasteful depth, clean iconography and a consistent spacing system. Establish reusable design tokens and components before duplicating patterns across screens. Be creative, but keep the interface readable and practical.

The visual language should be coherent across desktop and mobile. Prefer a persistent **bottom navigation on mobile** rather than a conventional dropdown or cramped tab menu. On larger screens, adapt the navigation intelligently without losing the product identity. Make touch targets comfortable and respect mobile safe areas.

### Required experience and screens

1. **Loading / splash screen:** Create a temporary logo mockup and a short, polished loading transition. Keep it lightweight and make it easy to replace the mock logo later.
2. **Entry and account screen:** Support sign-in, sign-up and guest access. Guest users may browse and check learning content, but their progress must not be recorded. Clearly distinguish guest mode from authenticated mode.
3. **Main application:** After successful entry, use a subtle fade/transition into the app shell. Provide these primary destinations:
   - **Home:** welcoming dashboard, continue-learning area, useful shortcuts and relevant summaries.
   - **Schedule:** create the structure and empty/loading states now; schedule content will be supplied later.
   - **Lesson:** organized subject/course/lesson browsing and readable lesson detail pages.
   - **Video:** a dedicated video-learning area with appropriate loading, empty and playback states.
   - **Exercise:** structured practice, question navigation, answer interaction and feedback.
   - **Exam:** exam overview, instructions, question flow, submission and result states. Do not mix exam records with ordinary exercise attempts.
   - **Progress:** authenticated-user progress, activity history and useful visual summaries. Guest mode must not persist progress.
4. **Settings:** account/profile, theme or appearance preferences where practical, accessibility preferences, privacy and sign-out. Do not create fake settings that do nothing.

Every destination needs its own purposeful information hierarchy, page structure, empty state, loading state and responsive behavior. Do not make every tab the same card grid with a different heading.

### Document ingestion and educational content backend

Design a safe, scalable pipeline for batches of uploaded PDF screenshots and image files:

1. Accept supported image/PDF formats with file-size/type validation.
2. Store original files in suitable object/file storage; do not put large binary files directly into ordinary database rows.
3. Extract text from digital PDFs directly when possible; use OCR for scanned pages and screenshots.
4. Preserve document identity, page number, ordering and source references.
5. Convert extracted content into validated, structured educational records: subjects, units, lessons, explanations, examples, exercises, questions, answer keys and exam sections.
6. Keep uncertain OCR results flagged for review. Never silently invent missing text, formulas, diagrams or answer keys.
7. Support deduplication, processing status, retry/error handling and safe reprocessing when a source changes.
8. Make approved structured content available to the Lesson, Exercise and Exam areas through reusable APIs/data services.
9. Keep storage efficient: original files in object storage, compact metadata and structured content in the database, thumbnails/derivatives compressed, large lists paginated and images lazy-loaded. Use semantic/vector search only where it provides a real benefit.
10. Apply authentication, authorization, upload validation, private storage rules, rate limits and secure handling of user content. Never expose private source files publicly by default.

Keep a clear separation between source documents, extracted text, reviewed educational content, user attempts and user progress. Track source provenance so content can be traced back to its original file and page.

### Engineering and quality requirements

- First inspect the existing stack, project structure, dependencies, routes, data model and current implementation. Preserve working functionality.
- Prefer a maintainable modular architecture and reusable components. Avoid unnecessary microservices and unnecessary dependencies.
- Define clear data models, API contracts, validation, error states and loading states before wiring complex features.
- Use realistic typed data structures and consistent naming. Avoid giant components, duplicated logic, placeholder-only buttons and fake functionality.
- Keep secrets and private credentials out of frontend code and source control.
- Optimize for a smooth **60 FPS target on supported devices**, especially mobile: favor transform/opacity animation, avoid expensive layout thrashing, reduce unnecessary renders, lazy-load heavy features, optimize images and avoid oversized bundles.
- Respect `prefers-reduced-motion`, keyboard navigation, semantic HTML, accessible labels and sufficient contrast.
- Make animations purposeful and brief: splash transition, screen transitions, navigation feedback, subtle card interactions and meaningful loading feedback. Avoid constant background motion.
- Test responsive behavior at narrow mobile, tablet and desktop widths.
- Run the available build, type checks, linting and tests. Fix errors introduced by your changes. If a check cannot run in this environment, state exactly why rather than claiming it passed.

### Execution workflow — keep moving

1. Audit the current project and summarize the existing stack and constraints in a short internal implementation note.
2. Create a prioritized checklist covering design system, app shell/navigation, entry/guest behavior, each tab, backend/data model, document ingestion, security, responsiveness and performance.
3. Implement the shared design system and application shell first.
4. Implement the required screens and real navigation, then connect data and backend behavior.
5. Build the document ingestion pipeline with clear processing and review states.
6. Add motion and performance improvements without sacrificing accessibility.
7. Test the whole experience, fix regressions and refine visual consistency.
8. Update the checklist as work is completed. Continue through all independent tasks instead of stopping after a plan or a single screen.

**Final standard:** The result should feel like one thoughtfully art-directed education product. Prioritize strong visual identity, clear UX, real functionality, reliable content handling, safe data storage and mobile performance. If a backend service or credential is not configured, build the correct integration boundary and a clearly labeled development state; never fake successful persistence or security.

---

## C. Suggested implementation order

1. Inspect the current project and identify its framework/backend.
2. Establish design tokens, typography, component rules and responsive app shell.
3. Build splash, sign-in/sign-up and guest browsing behavior.
4. Build bottom navigation and all seven destination structures.
5. Define database entities and access rules.
6. Implement upload, OCR, extraction, review and content publishing.
7. Connect Lesson, Exercise and Exam to the same approved content model.
8. Add progress tracking for signed-in users only.
9. Add motion, accessibility and performance passes.
10. Run tests and refine the complete product.

**Remember:** This prompt is a project-wide direction, not permission to overwrite a working codebase blindly. Inspect first, preserve what works, and implement in controlled, verifiable stages.
