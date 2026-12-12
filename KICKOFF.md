# Claude Code kickoff prompt

Paste this into Claude Code in the VS Code terminal, from inside C:\dev\cinematic-avelune:

---

Read CLAUDE.md and look at both images in /reference before doing anything.

Then give me a short build plan (sections, scroll scenes, which visuals you will generate with Higgsfield, and an estimate of Higgsfield credits) and wait for my approval before scaffolding.

After I approve:
1. Scaffold Next.js (App Router) + TypeScript + Tailwind in this folder.
2. Build the hero first so it matches /reference/avelune-hero-desktop.jpg, and show me it running locally (desktop and 390px mobile) before moving on.
3. Then build the remaining sections from CLAUDE.md, one at a time.
4. Keep all copy and residence data in content.ts. Mark every sample price or figure as sample.
5. When everything is done, run a production build, fix any errors, and walk me through pushing to GitHub and deploying on Vercel.

Ask before spending Higgsfield credits on each batch.

