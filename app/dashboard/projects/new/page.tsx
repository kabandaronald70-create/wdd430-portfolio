import CreateProjectForm from "@/app/components/create-project-form";

export default function CreateProjectPage() {
  return (
    <div className="container mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Create New Project</h1>
      <CreateProjectForm />
    </div>
  );
}
