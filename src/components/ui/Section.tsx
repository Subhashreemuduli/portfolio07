import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
  after?: React.ReactNode;
  children: React.ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  className,
  after,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("section-space scroll-mt-28", className)}
    >
      <Container>
        <SectionHeading
          headingId={`${id}-heading`}
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
        />
        {children}
      </Container>
      {after}
    </section>
  );
}
