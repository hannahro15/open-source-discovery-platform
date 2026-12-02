# Project Plan

## Vision

A place where maintainers list open source projects that want help, and where developers find a project and an issue that fit their skills, language and time.

The platform does **not** host code. Projects stay on GitHub. We list them and add discovery on top: search, filters, and beginner-friendly issues pulled straight from the repo.

## Who it's for

- **Maintainers** want contributors. They sign in with GitHub, add a repository they maintain, and describe what help they need.
- **Contributors** want something to work on. They browse or search projects by language, topic and difficulty, then go to the issue on GitHub.

## MVP scope

In scope:

1. Sign in with GitHub.
2. Add a project by GitHub repository URL. Only people with write or admin access to the repo can add it.
3. Automatically pull repo metadata from the GitHub API: description, stars, languages, topics, license, and open `good first issue` / `help wanted` issues.
4. Browse and search projects, with filters for language and topic.
5. Project page: description, the maintainer's "how to help" note, and a list of open beginner-friendly issues.

Out of scope for the MVP (candidates for later):

- GitLab and other hosts
- Contributor profiles, badges and stats
- Notifications or email digests
- Comments or discussion on the platform (GitHub already has this)
- Recommendations ("projects for you")

## Tech stack

| Concern         | Choice                                   | Why                                                      |
| --------------- | ---------------------------------------- | -------------------------------------------------------- |
| Framework       | Next.js (App Router) + TypeScript        | One codebase for UI and API. Widely known by contributors. |
| Styling         | Tailwind CSS                             | Fast to build with, easy for contributors to follow.     |
| Database        | PostgreSQL                               | Reliable, free hosting available, good full-text search. |
| ORM             | Prisma                                   | Typed queries and simple migrations.                     |
| Auth            | Auth.js (NextAuth) with GitHub provider  | GitHub sign-in, and a token for checking repo access.    |
| GitHub data     | Octokit (GitHub REST/GraphQL API)        | Official client.                                         |
| Tests           | Vitest (unit), Playwright (end-to-end)   | Fast, TypeScript-native.                                 |
| CI              | GitHub Actions                           | Free for public repos.                                   |
| Local dev       | Docker Compose for Postgres              | One command to get a database.                           |
| Hosting (later) | Vercel + Neon/Supabase Postgres          | Free tiers fit an early open source project.             |

## Data model (first draft)

```
User
  id, githubId, username, name, avatarUrl, createdAt

Project
  id, githubRepoId, owner, name, fullName (owner/name), url,
  description, helpWantedNote (written by the maintainer),
  stars, primaryLanguage, license, openGoodFirstIssues,
  lastSyncedAt, createdAt, submittedById -> User

Language       id, name               (Project <-> Language, many-to-many)
Topic          id, name               (Project <-> Topic, many-to-many)
```

Issues are fetched live from GitHub (with caching) instead of being stored, so they never go stale.

## Milestones

### Milestone 1: Foundation
Project scaffold, linting, CI, database, local dev setup, tests.

### Milestone 2: MVP
GitHub sign-in, add a project, sync metadata from GitHub, browse/search, project page.

### Milestone 3: Launch
Deploy, landing page, seed with a first set of real projects, announce.

### After launch
Scheduled re-sync of repo data, more filters (difficulty, activity), GitLab support, contributor profiles.

## Open questions

- Should projects need approval before they appear, or go live immediately and be reported if spammy?
- Minimum bar for listing a project (license required? recent activity?)
- How often should repo data be refreshed, given GitHub API rate limits?
