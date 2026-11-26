import { signOutAction } from "@/app/lib/actions";

export function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className="text-sm font-semibold text-red-200 hover:text-red-100 transition-colors"
      >
        Sign Out
      </button>
    </form>
  );
}
