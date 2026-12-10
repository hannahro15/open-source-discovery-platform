import Link from 'next/link';

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6">
     <h1 className="text-2xl font-bold mb-4 text-center mt-8">Welcome to the Open Source Discovery Platform!</h1>
     <p className="text-center italic mb-4">Discover and explore open source projects easily.</p>
     <div className="flex justify-center gap-4 mb-4">
     <Link href="/projects" className="btn">Browse Projects</Link>
     <Link href="/submit" className="btn">Submit a Project</Link>
     </div>
<div>
    <h2 className="text-xl font-bold mb-4 text-center">How It Works</h2>
    <ul className="list-disc list-inside mb-4 text-center">
      <li>Browse through a curated list of open source projects.</li>
      <li>Explore project details and contribute to the ones that interest you.</li>
      <li>Submit your own project to share it with the community.</li>
    </ul>
    </div>
    </div>
  );
}
