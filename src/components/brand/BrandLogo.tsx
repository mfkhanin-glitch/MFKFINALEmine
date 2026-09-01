"use client";

import { cn } from "@/lib/utils";
import { PrimaryBrandLogo } from "./PrimaryBrandLogo";

interface BrandLogoProps {
  className?: string;
  size?: number;
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <div className={cn("inline-flex items-center justify-center", className)}>
      <PrimaryBrandLogo />
    </div>
  );
}

