import { SubmitProjectForm } from "@/components/SubmitProjectForm";

export default function SubmitProject() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Submit Project</h1>
        <p className="mb-4 italic">
          Submissions aren&apos;t open yet. You can look at the form now to see
          what we&apos;ll ask for.
        </p>
      </div>
      <SubmitProjectForm />
      <p className="mt-4 italic">
        A reminder that not all submissions will be approved and posted on the
        website. A maintainer will review each submission before it is listed.
      </p>
      <p className="mt-4 italic">
        Please ensure your project meets our submission guidelines before
        submitting.
      </p>
      <p className="mt-4 italic">
        Thank you for contributing to the open source community!
      </p>
    </div>
  );
}
