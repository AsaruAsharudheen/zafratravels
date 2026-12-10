import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  light?: boolean;
}

export function Breadcrumbs({ items, light = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-sm font-medium ${
          light ? "text-white/80" : "text-[#102B4E]/70"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`inline-flex items-center gap-1 transition-colors ${
              light ? "hover:text-[#20B9E8]" : "hover:text-[#0876D9]"
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.name} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    light ? "hover:text-[#20B9E8]" : "hover:text-[#0876D9]"
                  }`}
                >
                  {item.name}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className={light ? "text-white font-semibold" : "text-[#06458A] font-semibold"}
                >
                  {item.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
