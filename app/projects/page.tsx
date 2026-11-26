import { getProjects } from "@/app/lib/data";
import Link from "next/link";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Projects Overview</h2>

      <ul className="space-y-4">
        {projects.map((p) => (
          <li key={p.id} className="p-4 bg-gray-100 rounded shadow-sm">
            <strong className="text-xl">
              <Link href={`/projects/${p.id}`} className="hover:underline">
                {p.title}
              </Link>
            </strong>
            <p className="text-gray-600">{p.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
