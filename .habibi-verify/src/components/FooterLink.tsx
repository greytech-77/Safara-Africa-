"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Footer link that marks itself as the current page (aria-current) on its own section.
export default function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const p = usePathname();
  return <Link href={href} aria-current={p === href ? "page" : undefined}>{children}</Link>;
}
