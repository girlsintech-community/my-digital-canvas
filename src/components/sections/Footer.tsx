import { useState } from "react";
import { ArrowUpRight, Calendar, Github, Heart, Instagram, Linkedin, Mail, MapPin, Send, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { AdminModal } from "@/components/admin/AdminModal";

const FOOTER_SOCIALS = [
  { icon: Youtube, href: "https://www.youtube.com/@themanikdiaries", label: "YouTube" },
  { icon: Instagram, href: "https://instagram.com/manik.3000", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com/themanikdiaries", label: "X" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/mrmanik/", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/manik-007", label: "GitHub" },
  { icon: Send, href: "https://t.me/manik_explorer", label: "Telegram" },
  { icon: Calendar, href: "https://calendly.com/manik_/discussion", label: "Calendly" },
  { icon: () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 2.943 0 3.357c0 .414.103 3.506.535 4.01C1.04 7.923 1.683 8.6 2.691 8.6h18.618c1.008 0 1.651-.677 2.156-1.233.432-.504.535-3.596.535-4.01 0-.414-.139-1.449-.902-1.792-.659-.299-1.664-.621-4.3 1.24C16.046 4.747 13.087 8.686 12 10.8zM12 13.2c-1.087 2.114-4.046 6.053-6.798 7.995-2.636 1.861-3.641 1.539-4.3 1.24C.139 22.092 0 21.057 0 20.643c0-.414.103-3.506.535-4.01C1.04 16.077 1.683 15.4 2.691 15.4h18.618c1.008 0 1.651.677 2.156 1.233.432.504.535 3.596.535 4.01 0 .414-.139 1.449-.902 1.792-.659.299-1.664.621-4.3-1.24C16.046 19.253 13.087 15.314 12 13.2z"/></svg>, href: "https://bsky.app/profile/themanikdiaries.bsky.social", label: "Bluesky" },
  { icon: () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.95 14.675c-.288.775-.913 1.35-1.688 1.575a9.3 9.3 0 01-2.362.3c-.875 0-1.738-.1-2.55-.3-.5-.125-.963-.35-1.375-.65-.1-.075-.175-.175-.225-.288-.05-.112-.062-.237-.025-.35.037-.112.1-.212.2-.275a.48.48 0 01.35-.075c.112.025.212.087.287.175.325.25.7.425 1.1.525.7.175 1.425.25 2.163.238.7.012 1.4-.075 2.075-.238.412-.112.775-.35 1.05-.675.25-.3.388-.675.375-1.062.012-.4-.125-.787-.388-1.088-.275-.3-.637-.512-1.037-.612-.7-.175-1.425-.275-2.15-.3-.763-.025-1.525-.125-2.263-.3-.475-.125-.912-.362-1.275-.688-.35-.325-.6-.737-.712-1.2-.113-.462-.088-.95.075-1.4.162-.45.463-.837.862-1.112.4-.275.863-.438 1.35-.475.488-.037.975.013 1.438.15.5.137.975.362 1.4.663.1.075.175.175.225.288.05.112.062.237.025.35a.48.48 0 01-.2.275.48.48 0 01-.35.075.48.48 0 01-.287-.175c-.325-.237-.7-.412-1.1-.512-.45-.1-.912-.15-1.375-.137-.45-.013-.9.05-1.325.187-.275.1-.5.275-.65.512-.15.237-.2.525-.15.8.05.275.2.525.413.712.225.2.5.337.8.4.663.15 1.338.238 2.013.263.763.025 1.525.125 2.263.3.475.125.912.363 1.275.688.35.325.6.738.712 1.2.113.463.088.95-.075 1.4z"/></svg>, href: "https://peerlist.io/manik", label: "Peerlist" },
  { icon: () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>, href: "https://medium.com/@manik23265", label: "Medium" },
  { icon: () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M22.351 8.019l-6.37-6.37a5.63 5.63 0 00-7.962 0l-6.37 6.37a5.63 5.63 0 007.962 0l6.37-6.37a5.63 5.63 0 000-7.962zM12 15.953a3.953 3.953 0 110-7.906 3.953 3.953 0 010 7.906z"/></svg>, href: "https://manik007.hashnode.dev/", label: "Hashnode" },
];

const Footer = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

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
              Get in touch <ArrowUpRight size={16} />
            </Link>
            <a href="mailto:manik.officialwork@gmail.com" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted">
              <Mail size={16} /> Email me
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {FOOTER_SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                title={s.label}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-1.5">
            <MapPin size={14} />
            <span>Chandigarh, India</span>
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
