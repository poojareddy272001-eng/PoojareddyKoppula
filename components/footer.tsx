import { personalInfo } from "@/lib/data";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 border-t" role="contentinfo" aria-label="Site footer">
      <div className="max-width-container section-padding">
        <div className="text-center">
          <p className="text-sm text-medium-contrast mb-2">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-sm text-medium-contrast flex items-center justify-center gap-1">
            Built with <Heart className="h-4 w-4 text-red-500 fill-current" aria-label="love" /> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}