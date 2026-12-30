import Image from "next/image";
import { cn } from "@/lib/utils";

interface SiteLogoProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export default function SiteLogo({
  size = 40,
  className,
  priority = false,
}: SiteLogoProps) {
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-slate-200/80 shadow-xs",
        className
      )}
      style={{ width: size, height: size }}
    >
      <Image
        src="/logo.jpeg"
        alt="Feni Polytechnic Institute Logo"
        fill
        sizes={`${size}px`}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
