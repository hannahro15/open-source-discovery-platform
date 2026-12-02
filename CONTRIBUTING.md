# Contributing

Thanks for wanting to help! This project is a platform for discovering open source projects to contribute to, so it's only right that it's easy to contribute to as well.

By taking part you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Where to start

- Read the [project plan](docs/PLAN.md) to see what we're building and why.
- Look for issues labelled [`good first issue`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22good+first+issue%22) or [`help wanted`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22help+wanted%22).
- Have an idea or found a bug? [Open an issue](https://github.com/hannahro15/open-source-discovery-platform/issues/new/choose) before starting large changes, so we can agree on the approach.

## Working on an issue

1. Comment on the issue to say you'd like to work on it, and wait for a maintainer to assign it to you. This stops two people doing the same work.
2. Fork the repo and create a branch from `main`, for example `feat/github-sign-in` or `fix/search-empty-state`.
3. Make your change. Keep pull requests small and focused on one issue.
4. Add or update tests where it makes sense.
5. Open a pull request, fill in the template, and link the issue (`Closes #123`).

If you get stuck, comment on the issue. Asking questions is welcome.

## Local setup

The app hasn't been scaffolded yet (see the Foundation milestone). This section will be filled in as part of that work, with how to install dependencies, start the database and run the app and tests.

## Commit messages

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add GitHub sign-in
fix: handle repos with no description
docs: explain local database setup
chore: update dependencies
```

## Code review

- A maintainer will review your pull request. Expect questions and suggestions; they're part of the process, not a judgement.
- CI must pass before merging.
- Pull requests are merged with squash merge.

## Reporting security issues

Please don't open public issues for security problems. See [SECURITY.md](SECURITY.md).
