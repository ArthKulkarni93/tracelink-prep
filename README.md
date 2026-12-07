# TraceLink Interview Prep

A study site with every non-frontend question reported from TraceLink interviews (OA, DSA, OOP/Java, SQL/DBMS, design, DevOps, projects, puzzles, HR), each linked to the write-up it came from, with practice links and a short approach.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## How it's organised

- `src/data/sources.ts`: every interview experience used (LeetCode, GeeksforGeeks, Glassdoor, AmbitionBox, Medium, …), with its URL, rounds, and whether the page was read in full or only through search-engine excerpts (some sites block automated readers).
- `src/data/q-coding.ts`: OA + DSA questions.
- `src/data/q-core.ts`: OOP & Java, SQL & DBMS, OS & networks.
- `src/data/q-other.ts`: design, DevOps, projects, puzzles, HR, SDET.
- `src/data/q-ai.ts`: ML & deep learning, transformers & LLMs, RAG & agentic AI.
- Each question has `evidence: 'reported' | 'jd' | 'prep'`. `reported` means it appears in a TraceLink interview write-up; `jd` means a TraceLink job posting (e.g. the Pune Agentic AI Engineer role) explicitly requires it; `prep` means it's the standard follow-up to something that was asked or required.

To add a question you find later, append an object to the right `q-*.ts` file and reference a source id (add the source to `sources.ts` first if it's new).

Progress (done / starred) is stored in the browser's localStorage.

Stack: Vite, React 19, TypeScript, Tailwind CSS v4, lucide-react.
