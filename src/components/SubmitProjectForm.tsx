"use client";

export function SubmitProjectForm() {

  return (
    <form className="flex flex-col gap-4">
    <div className="flex flex-col gap-4">
      <label htmlFor="name" className="text-left font-bold">
        Project Name
      </label>
      <input
        id="name"
        type="text"
        name="name"
        placeholder="Project Name"
        className="border p-2"
      />
      <label htmlFor="repoUrl" className="text-left font-bold">
        Repository URL
      </label>
      <input
        id="repoUrl"
        type="url"
        name="repoUrl"
        placeholder="Repository URL"
        className="border p-2"
      />
      <label htmlFor="description" className="text-left font-bold">
        Project Description
      </label>
      <textarea
        id="description"
        name="description"
        placeholder="Project Description"
        className="border p-2"
      />
      <button type="submit" className="bg-blue-600 text-white p-2 rounded w-50">
        Submit
      </button>
    </div>
    </form>
  );
}
