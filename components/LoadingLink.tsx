"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useLoading } from "./LoadingProvider";

type LoadingLinkProps = React.ComponentProps<typeof Link> & {
  className?: string;
  children: React.ReactNode;
};

export default function LoadingLink({ className, children, ...props }: LoadingLinkProps) {
  const pathname = usePathname();
  const { startLoading } = useLoading();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    // Avoid reload if already on the page
    if (props.href === pathname) return;

    startLoading(() => {});
  };

  return (
    <Link {...props} onClick={handleClick} className={cn("transition-opacity", className)}>
      {children}
    </Link>
  );
}
