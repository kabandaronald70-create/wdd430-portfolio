import Link from "next/link";
import { deleteProject } from "@/app/lib/actions";

export default function ProjectActions({
  projectId,
}: {
  projectId: number;
}) {
  return (
    <div className="flex gap-4">
      <Link
        href={`/dashboard/projects/${projectId}/edit`}
        className="text-blue-600 hover:underline"
      >
        Edit
      </Link>
      <form
        action={async () => {
          "use server";
          await deleteProject(String(projectId));
        }}
      >
        <button type="submit" className="text-red-600 hover:underline">
          Delete
        </button>
      </form>
    </div>
  );
}
