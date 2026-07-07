import { SunMark } from "@/components/motifs/SunMark";

export function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-2 text-sun-600">
      <SunMark className="h-5 w-5" />
      <span className="text-sm font-semibold tracking-[0.2em] uppercase">
        {children}
      </span>
    </div>
  );
}
