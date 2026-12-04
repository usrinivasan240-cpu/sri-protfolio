import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ReactNode } from "react";

interface PageSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  tone?: "default" | "deep";
  action?: ReactNode;
  headingAlign?: "left" | "center";
}

export function PageSection({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  tone = "default",
  action,
  headingAlign = "left",
}: PageSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "section-pad border-b border-line",
        tone === "deep" && "bg-bg-deep",
        className,
      )}
    >
      <div className="container-page">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          action={action}
          align={headingAlign}
        />
        {children}
      </div>
    </section>
  );
}
