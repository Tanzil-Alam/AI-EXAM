# AI-EXAM
Examiner is a web app I built to turn raw study passages, chapter notes, or book excerpts into interactive multiple-choice practice exams. Instead of staring at a wall of text and hoping it sticks, I wanted a focused place where I can drop in what I just read, pick how many questions I want, set the difficulty, and test myself right away. The interface is built around a single-screen layout with no heavy frameworks or visual clutter—just a passage editor, a loading state while questions are being generated, a one-by-one exam view with progress tracking, and a results screen that breaks down how I did so I can retake the set or move on to a new passage.

## Features
- Paste any passage, notes, or chapter text with live word counting
- Choose question count and difficulty level before starting
- Clear button in the top bar on the setup screen to wipe the text quickly
- Loading screen while questions are being generated
- One-by-one MCQ view with progress bar, A–D options, and Previous / Next / Submit navigation
- Results screen with score, percentage, and question-by-question breakdown plus Retake Exam and New Passage actions

## Setup
- Built as plain HTML, CSS, and vanilla JavaScript (`index.html`, `style.css`, `script.js`)
- Set `GEMINI_API_KEY` in Vercel environment variables
- Use a build step that writes `window.GEMINI_API_KEY` into `env.js` and load `env.js` before `script.js`
- Deploy to Vercel and run a fresh build whenever you update the environment variable

## AI Use
- Uses the Gemini API (`gemini-3.5-flash-lite`) to generate multiple-choice questions strictly from the passage you paste
- Requests JSON output and normalizes it into questions, four options, and the right answer index
- Handles missing keys, bad status codes, or empty responses by sending you back to the setup screen with a clear message instead of crashing
- And in code, Its a little bit, Like For javascript errors and bug fixing. But Yeah, Its about 20%

## How I used AI in coding

I used AI to help me about JS, I'am not a PRO in JS, I'am a begginer. Like I asked, "How to add API key from .env in JS?"  This type of questions are asked. That's it, About 20% Maximum, since it was too long code.

## My Idea
- Make self-testing fast and frictionless right after reading notes or chapters
- Keep the UI clean, tight, and focused on one question at a time instead of a cluttered page
- Keep the codebase simple and hand-written without bloated libraries

## My Strugles
- Remembering to keep changes small and step-by-step instead of dumping everything at once
- Catching small mistakes like CSS selector typos, hardcoded key strings, and missing build output folders on Vercel
- Making sure API errors show real feedback instead of failing silently or falling back to fake data

## Thank you
- Thanks to everyone testing it, giving feedback, and helping debug the build and API flow along the way

## Demo
To Try the project, go to - https://ai-exam-dun.vercel.app/

## Image

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/14b66f18-a537-4105-a16b-5479528dc5d6" />
