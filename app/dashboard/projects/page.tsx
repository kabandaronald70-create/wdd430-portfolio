import Link from "next/link";
import { getProjects } from "@/app/lib/data";
import ProjectActions from "@/app/components/project-actions";

export const instant = false;

export default async function DashboardProjectsPage() {
  const projects = (await getProjects()).reverse();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Manage Projects</h2>
        <Link
          href="/dashboard/projects/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add New Project
        </Link>
      </div>

      <ul className="space-y-4">
        {projects.map((p) => (
          <li
            key={p.id}
            className="p-4 bg-gray-50 border rounded shadow-sm flex justify-between items-center"
          >
            <div>
              <strong className="text-xl">{p.title}</strong>
              <p className="text-gray-600">{p.description}</p>
            </div>
            <ProjectActions projectId={p.id} />
          </li>
        ))}
      </ul>
    </div>
  );
}
