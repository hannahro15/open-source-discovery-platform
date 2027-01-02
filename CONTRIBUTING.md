# Contributing

Thanks for wanting to help! This project is a platform for discovering open source projects to contribute to, so it's only right that it's easy to contribute to as well.

By taking part you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Where to start

- Look for issues labelled [`good first issue`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22good+first+issue%22) or [`help wanted`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22help+wanted%22).
- Have an idea or found a bug? [Open an issue](https://github.com/hannahro15/open-source-discovery-platform/issues/new/choose) before starting large changes, so we can agree on the approach.

## Working on an issue

1. Comment on the issue to say you'd like to work on it, and wait for the maintainer to assign it to you. **Please don't start work or open a pull request until you're assigned.** This stops two people doing the same work. Pull requests for issues that aren't assigned to you may be closed. This project moves quickly, so if you haven't opened a pull request within 2 weeks of being assigned, the issue will be unassigned so someone else can pick it up. Just comment again if you'd like it back. For a very small fix, like a typo, you can open a pull request without being assigned if nobody else has the issue, but I'd still rather you ask first.
2. First time? Fork and clone the repo by following [Local setup](#local-setup), then come back here.

   Sync your fork with `main`, then create a new branch from the up-to-date `main`. Start a fresh branch for every issue — don't reuse an old one.

   First sync your fork on GitHub: go to your fork's page, click **Sync fork**, then **Update branch**.

   Then update your local copy and create the new branch:

   ```bash
   git switch main
   git pull
   git switch -c feat/project-search
   ```

   Replace `feat/project-search` with a name for your issue, e.g. `fix/search-empty-state`.

3. Make your change. Keep pull requests small and focused on one issue.
4. Add or update tests where it makes sense, and run `npm test` before you open a pull request.
5. Open a pull request and link the issue (`Closes #123`).
6. Everyone whose pull request is merged is added to [CONTRIBUTORS.md](CONTRIBUTORS.md) by the maintainer, in batches, so please don't add your own name. If your pull request was merged more than two weeks ago and you're still not on the list, comment on your pull request and I'll add you.

### Keeping your branch up to date

While your pull request is open, keep your branch in sync with `main`. If GitHub says your branch is out of date or has conflicts:

1. Sync your fork again on GitHub (**Sync fork → Update branch**).
2. Merge the latest `main` into your branch and push:

   ```bash
   git switch main
   git pull
   git switch your-branch
   git merge main
   git push
   ```

   Replace `your-branch` with your branch name.

   When GitHub shows it, the **Update branch** button on your pull request does the same thing.

If you get stuck, comment on the issue. Asking questions is welcome.

If you can no longer work on an issue, comment to say so, and it will be unassigned so someone else can pick it up.

## Where things live

- `src/app/`: routes, pages and layouts.
- `src/components/`: shared UI components, with site-specific components grouped below.
  - `home/`: sections of the home page.
  - `layout/`: site header, footer and navigation.
  - `projects/`: project browsing, filtering, cards and details.
  - `shared/`: components used across the site, such as `Button`.
  - `submit/`: project submission form and listing requirements.
  - `ui/`: the basic buttons and form fields built on Base UI.
  - Keep reusable components such as `JsonLd` and `RelativeDate` in `src/components/` itself.
- `src/hooks/`: shared React hooks.
- `src/providers/`: wrappers around the whole site.
- `src/lib/`: shared utilities and application logic.
- `src/data/`: project data and other static data.

Keep component tests next to their components. Put new components in the folder for the part of the site they belong to.

## Code conventions

- Use `Button` from `src/components/shared/Button.tsx` instead of creating a new button style.
- Use `route()` from `src/routes.generated.ts` for links between pages. `npm run dev` and `npm run build` update that file; don't edit it by hand.

### Page titles

New pages should export a `metadata` object with a descriptive `title`, their own `description` and a canonical URL (`alternates.canonical`).
The root layout automatically adds the site name to page titles.
Wrap each page's `h1` and its intro line in `.page-header`.

### Formatting

Prettier formats the code. Run `npm run format` before you commit, or install the Prettier extension in your editor and turn on "format on save".

### Icons

Icons come only from [lucide-react](https://lucide.dev/icons/). Import each one by name:

```tsx
import { ExternalLink } from "lucide-react";
```

- Decorative icons, next to text that already says the same thing, get `aria-hidden="true"`.
- Buttons and links that show only an icon need an accessible name, for example `aria-label="Menu"`.
- Don't add other icon packages or paste in SVGs.

## Local setup

### What you need

- [Node.js](https://nodejs.org/) 22.22.2 or later (24 recommended) (check with `node -v`)
- [Git](https://git-scm.com/)

### Run the app

1. [Fork the repository](https://github.com/hannahro15/open-source-discovery-platform/fork), then clone your fork:

   ```
   git clone https://github.com/<your-username>/open-source-discovery-platform.git
   cd open-source-discovery-platform
   ```

2. Install the dependencies:

   ```
   npm install
   ```

3. Start the app:

   ```
   npm run dev
   ```

4. Open http://localhost:3000 in your browser. Changes you make in `src/` show up straight away.

### GitHub details

The site reads each project's licence, last update, open issues and contributing guide from GitHub. That works without any setup, but GitHub allows only 60 requests an hour without a token. If the details go missing, copy `.env.example` to `.env.local` and add a token.

### Before you open a pull request

Check that these pass:

```
npm run lint
npm run typecheck
npm run build
npm test
```

### Common problems

- **`npm install` fails or the app won't start:** check your Node.js version with `node -v`. It needs to be 22.22.2 or later.
- **Port 3000 is already in use:** stop the other app using it, or run `npm run dev -- -p 3001` and open http://localhost:3001 instead.

## Voluntary contributions

All contributions are voluntary, and no payment is offered or accepted.

## Commit messages

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add project search
fix: handle repos with no description
docs: explain how to run the checks
chore: update dependencies
```

## Code review

- Your pull request will be reviewed. Expect questions and suggestions; they're part of the process, not a judgement.
- Pull requests are merged with squash merge.
