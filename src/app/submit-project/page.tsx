import { SubmitProjectForm } from "@/components/SubmitProjectForm";

export default function SubmitProject() {
  return (
    <div className="mx-auto max-w-5xl px-6 text-center">
      <h1 className="mt-8 mb-4 text-2xl font-bold">Submit Project</h1>
      <p className="italic mb-4">Submit your open source project to be listed on our platform. Submissions not open just yet but keep an eye on this page.</p>
      <SubmitProjectForm />
      <p className="italic mt-4">A reminder that not all submissions will be approved and posted on the website. A maintainer will review each submission before it is listed.</p>
      <p className="italic mt-4">Please ensure your project meets our submission guidelines before submitting.</p>
      <p className="italic mt-4">Thank you for contributing to the open source community!</p>
      <p className="italic mt-4">Also, feel free to submit a pr/issue to get your project added directly from the repo.</p>
    </div>
  );
}