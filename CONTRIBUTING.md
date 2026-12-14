<div align="center"><sub>Developed by <b>Syed Muhammad Tayyab</b></sub></div>

# Contributing to KALLE Virtual Store

Thanks for wanting to hang something new on the rail. ▚▞

## Getting set up

```bash
git clone https://github.com/Syed-Muhammad-Tayyab/KALLE-MERN-Store.git
cd KALLE-MERN-Store
npm install
npm run dev
```

- Store → http://localhost:5173
- API → http://localhost:5000
- Admin → `admin@kalle.store` / `Admin@12345`

## Workflow

1. Fork the repo and create a branch: `feat/short-name` or `fix/short-name`.
2. Keep changes focused, one feature or fix per pull request.
3. Make sure `npm run build` passes and the app still starts with `npm run dev`.
4. Add screenshots to the PR for any UI change.
5. Open the pull request and fill in the template.

## Commit style

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(store): add wishlist button to the detail panel
fix(api): return stock when an order is cancelled twice
docs(readme): update screenshots
```

## Code style

- 2-space indentation and LF line endings (see `.editorconfig` and `.gitattributes`)
- React function components and hooks; keep the KALLE design tokens in `client/src/styles/global.css`
- Server: ES modules, async handlers wrapped with `ah()`, errors thrown as `HttpError`

## Reporting bugs

Open an issue using the **Bug report** template, and include your OS, Node version and the terminal output.

By contributing, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
