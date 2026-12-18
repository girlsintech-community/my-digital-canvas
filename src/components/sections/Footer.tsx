import { useState } from "react";
import { ArrowUpRight, Calendar, FileText, Github, Heart, Instagram, Linkedin, Mail, MapPin, Send, Twitch, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { AdminModal } from "@/components/admin/AdminModal";
import { useSiteContent } from "@/hooks/useSiteContent";
import { STATS } from "@/lib/stats";
import ResumePdfLink from "@/components/ResumePdfLink";

const FOOTER_LINKS = [
  { label: "Projects", to: "/projects" },
  { label: "Writing", to: "/content" },
  { label: "Events", to: "/events-organised" },
  { label: "Wall of Love", to: "/wall-of-love" },
  { label: "Resume", to: "/resume" },
];

const FOOTER_SOCIALS = [
  { icon: Youtube, href: "https://www.youtube.com/@themanikdiaries", label: "YouTube" },
  { icon: Instagram, href: "https://instagram.com/manik.3000", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com/themanikdiaries", label: "X" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/mrmanik/", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/manik-007", label: "GitHub" },
  { icon: Send, href: "https://t.me/manik_explorer", label: "Telegram" },
  { icon: Calendar, href: "https://calendly.com/manik_/discussion", label: "Calendly" },
  { icon: () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 2.943 0 3.357c0 .414.103 3.506.535 4.01C1.04 7.923 1.683 8.6 2.691 8.6h18.618c1.008 0 1.651-.677 2.156-1.233.432-.504.535-3.596.535-4.01 0-.414-.139-1.449-.902-1.792-.659-.299-1.664-.621-4.3 1.24C16.046 4.747 13.087 8.686 12 10.8zM12 13.2c-1.087 2.114-4.046 6.053-6.798 7.995-2.636 1.861-3.641 1.539-4.3 1.24C.139 22.092 0 21.057 0 20.643c0-.414.103-3.506.535-4.01C1.04 16.077 1.683 15.4 2.691 15.4h18.618c1.008 0 1.651.677 2.156 1.233.432.504.535 3.596.535 4.01 0 .414-.139 1.449-.902 1.792-.659.299-1.664.621-4.3-1.24C16.046 19.253 13.087 15.314 12 13.2z"/></svg>, href: "https://bsky.app/profile/themanikdiaries.bsky.social", label: "Bluesky" },
  { icon: Twitch, href: "https://twitch.tv/themanikdiaries", label: "Twitch" },
  { icon: () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>, href: "https://medium.com/@manik23265", label: "Medium" },
  { icon: () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M22.351 8.019l-6.37-6.37a5.63 5.63 0 00-7.962 0l-6.37 6.37a5.63 5.63 0 007.962 0l6.37-6.37a5.63 5.63 0 000-7.962zM12 15.953a3.953 3.953 0 110-7.906 3.953 3.953 0 010 7.906z"/></svg>, href: "https://manik007.hashnode.dev/", label: "Hashnode" },
];

const Footer = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const resumeUrl = useSiteContent().settings?.resumeUrl;

  return (
    <footer className="border-t border-border px-6 sm:px-10 pt-16 pb-8">
      <div className="max-w-3xl mx-auto">

        <div className="border-y border-border py-12 sm:py-16 text-center">
          <p className="no-justify text-xs font-semibold uppercase text-muted-foreground">Have an idea worth building?</p>
          <h2 className="mt-4 text-3xl sm:text-5xl font-semibold text-foreground">Let’s create something meaningful.</h2>
          <p className="no-justify mx-auto mt-4 max-w-xl text-sm sm:text-base text-muted-foreground">
            I’m always open to thoughtful conversations around communities, partnerships, content, and ambitious ideas.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/connect" className="inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-80">
              Get in Touch <ArrowUpRight size={16} />
            </Link>
            <a href="mailto:hey@themanikdiaries.tech" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted">
              <Mail size={16} /> Email me
            </a>
            {resumeUrl && (
              <ResumePdfLink url={resumeUrl} className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted">
                <FileText size={16} /> Resume (PDF)
              </ResumePdfLink>
            )}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {FOOTER_SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                title={s.label}
                className="social-icon text-muted-foreground transition-colors"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer" className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          {FOOTER_LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="text-foreground underline-offset-4 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-1.5">
            <MapPin size={14} />
            <span>{STATS.location}</span>
          </div>
          <p className="no-justify">© {new Date().getFullYear()} Manik. All rights reserved.</p>
          <p className="no-justify flex items-center gap-1">
            Built with
          <button
            onClick={() => setIsAdminOpen(true)}
            className="text-foreground hover:scale-125 transition-transform duration-200 focus:outline-none p-0.5 inline-flex items-center"
            title="Admin Panel"
            aria-label="Open admin panel"
          >
            <Heart size={14} className="fill-current" />
          </button>
          </p>
        </div>
      </div>

      <AdminModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </footer>
  );
};

export default Footer;
