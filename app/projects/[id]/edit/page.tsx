import { redirect } from "next/navigation";

export const instant = false;

export default async function LegacyEditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/dashboard/projects/${id}/edit`);
}
