import { BackToTop } from "@/components/sections/BackToTop";
import { CopyrightYear } from "@/components/sections/CopyrightYear";
import { Container } from "@/components/ui/Container";
import { footerContent } from "@/data/site";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <Container className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-center md:text-left">
        <div>
          <p className="font-heading text-sm font-semibold tracking-tight text-foreground">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-muted">{profile.title}</p>
          <p className="mt-2 text-xs text-muted">
            © <CopyrightYear /> {profile.name}
          </p>
        </div>
        <BackToTop />
      </Container>
    </footer>
  );
}
