# Open Source Discovery Platform

An open source platform where maintainers list projects that need help, and developers find projects and beginner-friendly issues to contribute to.

![Screenshot of the Open Source Discovery Platform home page at desktop size](.github/screenshots/home.png)

![Screenshot of the Open Source Discovery Platform projects page at desktop size](.github/screenshots/projects.png)

<img src=".github/screenshots/phone.png" alt="Screenshot of the Open Source Discovery Platform projects page on a mobile phone" width="250">

**Live site:** https://open-source-discovery-platform.vercel.app

## Why this exists

Smaller open source projects often struggle to get noticed. The big, popular projects take most of the attention, even when a smaller one would welcome help far more. At the same time, people who want to start contributing often don't know where to begin. This platform brings the two together, so smaller projects find contributors and newcomers find somewhere friendly to start.

## Features

- **Latest good first issues** on the home page: the newest beginner issues from the listed projects that nobody is assigned to yet

## Planned features

- **Home page** with a "New and needs help" feed that puts small projects first, instead of the most popular ones
- **Projects page** to search projects and filter by language, topic and the kind of help needed

See all [open issues](https://github.com/hannahro15/open-source-discovery-platform/issues) for the full plan.

## Tech stack

- Next.js
- TypeScript
- Tailwind CSS
- Vitest
- Playwright
- GitHub Actions
- Vercel

## Run it locally

You need [Node.js](https://nodejs.org/) 22.22.2 or later (24 recommended).

```
git clone https://github.com/hannahro15/open-source-discovery-platform.git
cd open-source-discovery-platform
npm install
npm run dev
```

Then open http://localhost:3000. For the full steps, including forking and common problems, see [Local setup](CONTRIBUTING.md#local-setup) in the contributing guide.

## Contributing

Contributions are welcome, and first-time contributors especially so.

1. Read the [contributing guide](CONTRIBUTING.md).
2. Pick an issue labelled [`good first issue`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22good+first+issue%22) or [`help wanted`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22help+wanted%22), or join a discussion on an issue labelled [`needs decision`](https://github.com/hannahro15/open-source-discovery-platform/issues?q=is%3Aopen+label%3A%22needs+decision%22).
3. Comment on the issue to say you'd like to work on it, and I'll assign it to you.
4. Wait until you're assigned before you start work or open a pull request. If there's no pull request within 2 weeks, I'll unassign it.
5. Open a pull request that links to the issue (for example `Closes #12`).

As the maintainer, I'll respond to and assign issues as soon as I can, but response times vary.

Please follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Contributors

Thank you to everyone who has helped build this site, including people who reported bugs, shared ideas or reviewed pull requests. See [CONTRIBUTORS.md](CONTRIBUTORS.md) for the full list, or the [GitHub contributors graph](https://github.com/hannahro15/open-source-discovery-platform/graphs/contributors).

## License

This project is licensed under the [MIT License](LICENSE).
