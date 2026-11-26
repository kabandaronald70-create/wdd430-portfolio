"use server";

import { signIn, signOut, auth } from "@/auth";
import { AuthError } from "next-auth";
import { z } from "zod";
import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const currentYear = new Date().getFullYear();

const ProjectFormSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  description: z
    .string()
    .min(20, "Description must be at least 20 characters."),
  technologies: z.string().min(2, "Add at least one technology."),
  type: z.enum(["opensource", "school"]),
  yearCompleted: z.coerce
    .number()
    .int("Year must be a whole number.")
    .gte(2000, "Year must be 2000 or later.")
    .lte(currentYear, `Year cannot be greater than ${currentYear}.`),
  link: z.string().optional(),
});

export type State = {
  errors?: {
    title?: string[];
    description?: string[];
    technologies?: string[];
    yearCompleted?: string[];
    type?: string[];
  };
  message?: string | null;
};

// Helper function to verify authentication before mutations
async function requireOwnerSession() {
  const session = await auth();
  if (!session?.user) throw new Error("Not authenticated");
  return session;
}

// 1. CREATE ACTION
export async function createProject(
  prevState: State,
  formData: FormData,
): Promise<State> {
  // Verify authentication first
  await requireOwnerSession();

  const validatedFields = ProjectFormSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    technologies: formData.get("technologies"),
    type: formData.get("type"),
    yearCompleted: formData.get("yearCompleted"),
    link: formData.get("link") || undefined,
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing or invalid fields. Failed to create project.",
    };
  }

  const { title, description, technologies, type, yearCompleted, link } =
    validatedFields.data;
  const techString = `{${technologies
    .split(",")
    .map((t) => `"${t.trim()}"`)
    .join(",")}}`;

  try {
    await sql`
      INSERT INTO projects (title, description, technologies, type, year_completed, link)
      VALUES (${title}, ${description}, ${techString}::text[], ${type}, ${yearCompleted}, ${link || null})
    `;
  } catch (error) {
    console.error("Database Error:", error);
    return { message: "Database Error: Failed to create project." };
  }

  revalidatePath("/projects");
  revalidatePath("/dashboard/projects");
  redirect("/dashboard/projects");
}

// 2. UPDATE ACTION
export async function updateProject(id: string, formData: FormData) {
  // Verify authentication first
  await requireOwnerSession();

  const validatedFields = ProjectFormSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    technologies: formData.get("technologies"),
    type: formData.get("type"),
    yearCompleted: formData.get("yearCompleted"),
    link: formData.get("link") || undefined,
  });

  if (!validatedFields.success) {
    throw new Error("Invalid project input.");
  }

  const { title, description, technologies, type, yearCompleted, link } =
    validatedFields.data;
  const techString = `{${technologies
    .split(",")
    .map((t) => `"${t.trim()}"`)
    .join(",")}}`;

  try {
    await sql`
      UPDATE projects 
      SET title = ${title}, 
          description = ${description}, 
          technologies = ${techString}::text[], 
          type = ${type}, 
          year_completed = ${yearCompleted}, 
          link = ${link || null}
      WHERE id = ${id}
    `;
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to update project.");
  }

  revalidatePath("/projects");
  revalidatePath("/dashboard/projects");
  redirect("/dashboard/projects");
}

// 3. DELETE ACTION
export async function deleteProject(id: string) {
  // Verify authentication first
  await requireOwnerSession();

  try {
    await sql`DELETE FROM projects WHERE id = ${id}`;
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to delete project.");
  }
  revalidatePath("/projects");
  revalidatePath("/dashboard/projects");
}

// 4. AUTHENTICATE ACTION
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Invalid email or password.";
        default:
          return "Something went wrong.";
      }
    }

    throw error;
  }
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
