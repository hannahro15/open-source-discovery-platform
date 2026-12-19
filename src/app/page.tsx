import Link from "next/link";

export default function Home() {
  return (
    <div className="page">
      <h1 className="text-center">
        Find small open source projects that need contributors
      </h1>
      <p className="mb-8 text-center">
        Anyone can submit a project. The site owner reviews each one before
        it&apos;s listed.
      </p>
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
    </div>
  );
}
