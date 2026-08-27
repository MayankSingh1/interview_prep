# AI Interview Coach for Designers

Interview preparation, simulation, evaluation, and improvement for product and design professionals.

Working name. Final name stays open until the MVP is defined.

## Artifacts

This workspace is the MVP handoff. Three artifacts, one source of truth:

1. **UX spec** (source of truth) — [`docs/ux-spec/00-readme.md`](docs/ux-spec/00-readme.md)
2. **Clickable HTML wireframe** — [`prototype/`](prototype/)
3. **Figma wireframes** — [Interview Coach MVP Wireframes](https://www.figma.com/design/PYacd8AfbVqthOBkfJFEIS)

Product requirements live in [`docs/prd/mvp-prd.md`](docs/prd/mvp-prd.md).

## How to use this repo

- **Product designers** start at the spec index, then screen flows, then the prototype.
- **Engineers** start at the object model, AI interaction model, and evidence graph, then the screen specs for states and contracts.
- **Visual design** comes after this handoff. These wireframes are structural, not branded.

## Prototype

From the repo root:

```bash
npm run dev
```

That starts the Vite app in `prototype/`. First-time setup:

```bash
cd prototype
npm install
cd ..
npm run dev
```

Lo-fi wireframe. Mock data. No backend, no live LLM, no real speech-to-text.

## Product loop

Know me → Understand my target → Prepare → Simulate → Challenge → Evaluate → Learn → Practice → Improve.
