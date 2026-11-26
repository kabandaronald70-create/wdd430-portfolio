import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectById } from "@/app/lib/data";

export const instant = false;

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: idParam } = await params;
  const id = Number(idParam);

  if (!Number.isSafeInteger(id) || id < 1) {
    notFound();
  }

  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl space-y-6 py-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
          {project.type === "opensource" ? "Open Source" : "School Project"}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">
          {project.title}
        </h1>
      </div>
      <p className="leading-relaxed text-slate-700">{project.description}</p>
      <div>
        <h2 className="font-semibold text-slate-900">Technologies</h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-teal-700 bg-teal-50 px-3 py-1 text-sm text-teal-900"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-semibold text-blue-700 underline"
        >
          View project
        </a>
      )}
      <div>
        <Link href="/projects" className="font-semibold text-slate-700 underline">
          Back to projects
        </Link>
      </div>
    </article>
  );
}
