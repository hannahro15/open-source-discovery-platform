# Contributing

Thanks for wanting to help! This project is a platform for discovering open source projects to contribute to, so it's only right that it's easy to contribute to as well.

By taking part you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Where to start

- Look for issues labelled [`good first issue`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22good+first+issue%22) or [`help wanted`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22help+wanted%22).
- Have an idea or found a bug? [Open an issue](https://github.com/hannahro15/open-source-discovery-platform/issues/new/choose) before starting large changes, so we can agree on the approach.

## Working on an issue

1. Comment on the issue to say you'd like to work on it, and wait for the maintainer to assign it to you. **Please don't start work or open a pull request until you're assigned.** This stops two people doing the same work. Pull requests for issues that aren't assigned to you may be closed.
2. Fork the repo and create a branch from `main`, for example `feat/project-search` or `fix/search-empty-state`.
3. Make your change. Keep pull requests small and focused on one issue.
4. Add or update tests where it makes sense.
5. Open a pull request, fill in the template, and link the issue (`Closes #123`).

If you get stuck, comment on the issue. Asking questions is welcome.

If you can no longer work on an issue, comment to say so, and it will be unassigned so someone else can pick it up.

## Local setup

### What you need

- [Node.js](https://nodejs.org/) 20.9 or later (check with `node -v`)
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

3. Copy the example settings file:

   ```
   cp .env.example .env.local
   ```

   `.env.local` is where your own settings go. Git ignores it, so it never gets committed. You don't need to fill it in yet; the Supabase values will be needed once the database is set up.

4. Start the app:

   ```
   npm run dev
   ```

5. Open http://localhost:3000 in your browser. Changes you make in `src/` show up straight away.

### Before you open a pull request

Check that these pass:

```
npm run lint
npm run build
```

### Common problems

- **`npm install` fails or the app won't start:** check your Node.js version with `node -v`. It needs to be 20.9 or later.
- **Port 3000 is already in use:** stop the other app using it, or run `npm run dev -- -p 3001` and open http://localhost:3001 instead.

The database setup and test commands will be added here once they exist (see [#22](https://github.com/hannahro15/open-source-discovery-platform/issues/22), [#25](https://github.com/hannahro15/open-source-discovery-platform/issues/25) and [#26](https://github.com/hannahro15/open-source-discovery-platform/issues/26)).

## Commit messages

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add project search
fix: handle repos with no description
docs: explain local database setup
chore: update dependencies
```

## Code review

- A maintainer will review your pull request. Expect questions and suggestions; they're part of the process, not a judgement.
- CI must pass before merging.
- Pull requests are merged with squash merge.
