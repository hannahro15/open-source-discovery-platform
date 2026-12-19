import Link from "next/link";

export default function Home() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>
          Find small open source projects that need contributors
        </h1>
        <p className="mb-8">
          Anyone can submit a project. The site owner reviews each one before
          it&apos;s listed.
        </p>
      </div>
      <div className="mb-10 flex justify-center gap-4">
        <Link href="/projects" className="btn">
          Browse projects
        </Link>
        <Link href="/submit-project" className="btn">
          Submit a project
        </Link>
      </div>
      <div className="mx-auto max-w-sm">
        <h2 className="text-center">How it works</h2>
        <ol className="mb-4 list-inside list-decimal space-y-2 text-left">
          <li>Submit your project with a short description.</li>
          <li>The site owner reviews the submission.</li>
          <li>Your project is listed on the projects page.</li>
        </ol>
      </div>
      <section className="mx-auto max-w-2xl text-left">
        <h2>Why this exists</h2>
        <p className="mb-4">
          Small open source projects often struggle to get noticed, because
          the big, popular ones take most of the attention. At the same time,
          people who want to start contributing often don&apos;t know where to
          begin. This site brings the two together, so small projects find
          contributors and newcomers find somewhere friendly to start.
        </p>
        <p className="mb-4">Have a small project that needs help?</p>
        <Link href="/submit-project" className="btn">
          Submit a project
        </Link>
      </section>
    </div>
  );
}
