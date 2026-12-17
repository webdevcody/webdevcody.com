import Link from "@/components/link";
import { Mail, ArrowRight } from "lucide-react";

export const NEWSLETTER_URL = "https://agenticjumpstart.com/newsletter";

export default function NewsletterCTA() {
  return (
    <section className="pb-4 pt-8">
      <div className="container mx-auto px-6">
        <Link
          href={NEWSLETTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group mx-auto flex w-fit items-center gap-3 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm text-muted-foreground transition-all hover:border-accent/60 hover:text-foreground"
        >
          <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>
            Want my newsletter?{" "}
            <span className="text-foreground group-hover:text-accent">
              Subscribe at Agentic Jumpstart
            </span>
          </span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
