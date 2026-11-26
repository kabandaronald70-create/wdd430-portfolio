"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { SignOutButton } from "./sign-out-button";

export default function NavLinks() {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const isActive = (path: string) => pathname === path;

  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-white sm:text-base">
      <li>
        <Link
          href="/"
          className={
            isActive("/")
              ? "font-bold text-yellow-300 underline decoration-2 underline-offset-4"
              : "transition-colors hover:text-blue-100"
          }
          aria-current={isActive("/") ? "page" : undefined}
        >
          Home
        </Link>
      </li>
      <li>
        <Link
          href="/about"
          className={
            isActive("/about")
              ? "font-bold text-yellow-300 underline decoration-2 underline-offset-4"
              : "transition-colors hover:text-blue-100"
          }
          aria-current={isActive("/about") ? "page" : undefined}
        >
          About
        </Link>
      </li>
      <li>
        <Link
          href="/projects"
          className={
            isActive("/projects") || pathname.startsWith("/projects/")
              ? "font-bold text-yellow-300 underline decoration-2 underline-offset-4"
              : "transition-colors hover:text-blue-100"
          }
          aria-current={isActive("/projects") ? "page" : undefined}
        >
          Projects
        </Link>
      </li>
      <li>
        <Link
          href="/contact"
          className={
            isActive("/contact")
              ? "font-bold text-yellow-300 underline decoration-2 underline-offset-4"
              : "transition-colors hover:text-blue-100"
          }
          aria-current={isActive("/contact") ? "page" : undefined}
        >
          Contact
        </Link>
      </li>

      {status === "loading" ? (
        <li>
          <span className="text-blue-300">...</span>
        </li>
      ) : session?.user ? (
        <>
          <li>
            <Link
              href="/dashboard/projects"
              className={
                isActive("/dashboard") || pathname.startsWith("/dashboard/")
                  ? "font-bold text-yellow-300 underline decoration-2 underline-offset-4"
                  : "transition-colors hover:text-blue-100"
              }
            >
              Dashboard
            </Link>
          </li>
          <li>
            <SignOutButton />
          </li>
        </>
      ) : (
        <li>
          <Link
            href="/login"
            className={
              isActive("/login")
                ? "font-bold text-yellow-300 underline decoration-2 underline-offset-4"
                : "transition-colors hover:text-blue-100"
            }
          >
            Sign In
          </Link>
        </li>
      )}
    </ul>
  );
}
