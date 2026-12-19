import { SubmitProjectForm } from "@/components/SubmitProjectForm";

export default function SubmitProject() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Submit Project</h1>
        <p className="italic mb-4">Submit your open source project to be listed on our platform. Submissions not open just yet but keep an eye on this page.</p>
      </div>
      <SubmitProjectForm />
      <p className="italic mt-4">A reminder that not all submissions will be approved and posted on the website. A maintainer will review each submission before it is listed.</p>
      <p className="italic mt-4">Please ensure your project meets our submission guidelines before submitting.</p>
      <p className="italic mt-4">Thank you for contributing to the open source community!</p>
      <p className="italic mt-4">Also, feel free to submit a pr/issue to get your project added directly from the repo.</p>
    </div>
  );
}