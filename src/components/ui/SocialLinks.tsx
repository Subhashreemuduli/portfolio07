import { Mail } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  className?: string;
};

export function SocialLinks({ className }: SocialLinksProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <IconButton
        href={profile.github}
        label="GitHub"
        target="_blank"
        rel="noreferrer"
      >
        <GithubIcon className="size-4" />
      </IconButton>
      <IconButton
        href={profile.linkedin}
        label="LinkedIn"
        target="_blank"
        rel="noreferrer"
      >
        <LinkedinIcon className="size-4" />
      </IconButton>
      <IconButton href={`mailto:${profile.email}`} label="Email">
        <Mail className="size-4" />
      </IconButton>
    </div>
  );
}
