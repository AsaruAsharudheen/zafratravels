import Link from "next/link";
import {
  Briefcase,
  Building2,
  CarFront,
  Compass,
  FileCheck2,
  Heart,
  Luggage,
  Plane,
  ShieldCheck,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { travelServices, type TravelService } from "@/data/services";
import { StaggerGroup, StaggerItem } from "@/components/animations/MotionPrimitives";

const iconMap: Record<TravelService["iconName"], React.ComponentType<{ className?: string }>> = {
  Plane,
  Luggage,
  FileCheck2,
  Building2,
  Briefcase,
  Users,
  Heart,
  Compass,
  CarFront,
  ShieldCheck,
};

export function ServicesGrid({ compact = false }: { compact?: boolean }) {
  return (
    <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {travelServices.map((service) => {
        const Icon = iconMap[service.iconName];
        const targetHref =
          service.slug === "visa-assistance"
            ? "/visa-assistance"
            : service.slug === "international-flight-booking"
            ? "/international-flight-booking"
            : `/services#${service.slug}`;

        return (
          <StaggerItem key={service.slug}>
            <Link
              href={targetHref}
              className="group flex h-full flex-col justify-between rounded-3xl border border-[#0876D9]/12 bg-white p-6 shadow-[0_12px_32px_-16px_rgba(6,69,138,0.14)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#009FE8]/40 hover:shadow-[0_24px_50px_-16px_rgba(8,118,217,0.28)]"
            >
              <div>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F9FD] text-[#0876D9] transition-colors group-hover:bg-gradient-to-br group-hover:from-[#06458A] group-hover:to-[#009FE8] group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#06458A] group-hover:text-[#0876D9]">
                  {compact ? service.shortTitle : service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#102B4E]/75 sm:text-sm">
                  {service.summary}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#0876D9]">
                <span>Explore Service</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}
