# redex

Snippet pad: React 19, Vite, Redux Toolkit, React Router, Tailwind v4. Data is saved in the browser (localStorage).

## Run
npm install
npm run dev

## Deploy on Vercel
1. Push the project to GitHub (node_modules is already in .gitignore).
2. vercel.com > Add New > Project > import the repo. Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
3. Deploy. `vercel.json` makes /pastes and /pastes/:id work on refresh.
