# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Purpose

This is a **GitHub profile repository** (`kazuji115/kazuji115`). GitHub automatically renders the `README.md` at the root of this repo on the [kazuji115](https://github.com/kazuji115) profile page. There is no application code, build system, or test suite.

## Repository Structure

```
kazuji115/kazuji115
├── README.md   ← Profile page content (rendered on the GitHub profile)
└── CLAUDE.md   ← This file; AI assistant guidance
```

> **Note:** `README.md` does not yet exist. Creating it is the primary outstanding task for this repository.

## Key File

- `README.md` — The profile page content displayed on GitHub. This is the **primary file** that matters. All meaningful changes happen here.
- `CLAUDE.md` — Guidance for AI assistants. Not rendered on the profile page.

## Development Workflow

1. **Edit** `README.md` directly — no build step, no dependencies, no local server needed.
2. **Commit** changes with a clear message (e.g., `"Update profile README"`).
3. **Push** to the `main` branch (or open a PR targeting `main`).
4. Changes are **immediately visible** on the public profile at https://github.com/kazuji115 after pushing to `main`.

### Branch Convention

| Branch | Purpose |
|--------|---------|
| `main` | Production — live profile page |
| `claude/*` | AI-generated feature/documentation branches |

When working on feature branches, open a pull request targeting `main` to get changes live.

## Content Guidelines for README.md

GitHub profile READMEs are freeform. Common sections include:

- **About / Bio** — A short introduction paragraph.
- **Tech stack / Skills** — Badges or bullet lists of languages/tools.
- **GitHub stats** — Dynamic stat cards (via third-party services like `github-readme-stats`).
- **Featured projects** — Links to pinned or notable repos.
- **Contact / Social** — Links to LinkedIn, Twitter/X, personal site, email, etc.

Keep the content concise and visually readable at GitHub's rendered width (~800 px).

## Markdown Conventions

- Use **GitHub Flavored Markdown (GFM)** — the only renderer that matters here.
- Badges: use the `https://img.shields.io/badge/...` pattern.
- Collapsible sections: wrap with `<details><summary>Title</summary>...</details>`.
- Centered content: wrap with `<div align="center">...</div>`.
- Animated SVGs and HTML `<img>` tags are supported in profile READMEs.
- Avoid raw HTML that requires JavaScript — GitHub strips scripts.

## What NOT to Do

- Do not add source code, configuration files, or project scaffolding — this is not an application repo.
- Do not add a `package.json`, `Makefile`, CI workflow, or similar — there is nothing to build or test.
- Do not modify `CLAUDE.md` unnecessarily; keep it focused on guidance for AI assistants.
