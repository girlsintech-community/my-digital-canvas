import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Youtube, Instagram, Github, Linkedin, Twitter, Send, Calendar, Twitch, Mail, FileText } from "lucide-react";
import profileImg from "@/assets/profile.webp";
import { STATS } from "@/lib/stats";
import ResumePdfLink from "@/components/ResumePdfLink";

const SOCIALS = [
  { icon: Youtube, href: "https://www.youtube.com/@themanikdiaries", label: "YouTube" },
  { icon: Instagram, href: "https://instagram.com/manik.3000", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com/themanikdiaries", label: "X" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/mrmanik/", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/manik-007", label: "GitHub" },
  { icon: Send, href: "https://t.me/manik_explorer", label: "Telegram" },
  { icon: Calendar, href: "https://calendly.com/manik_/discussion", label: "Calendly" },
  { icon: () => <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 2.943 0 3.357c0 .414.103 3.506.535 4.01C1.04 7.923 1.683 8.6 2.691 8.6h18.618c1.008 0 1.651-.677 2.156-1.233.432-.504.535-3.596.535-4.01 0-.414-.139-1.449-.902-1.792-.659-.299-1.664-.621-4.3 1.24C16.046 4.747 13.087 8.686 12 10.8zM12 13.2c-1.087 2.114-4.046 6.053-6.798 7.995-2.636 1.861-3.641 1.539-4.3 1.24C.139 22.092 0 21.057 0 20.643c0-.414.103-3.506.535-4.01C1.04 16.077 1.683 15.4 2.691 15.4h18.618c1.008 0 1.651.677 2.156 1.233.432.504.535 3.596.535 4.01 0 .414-.139 1.449-.902 1.792-.659.299-1.664.621-4.3-1.24C16.046 19.253 13.087 15.314 12 13.2z"/></svg>, href: "https://bsky.app/profile/themanikdiaries.bsky.social", label: "Bluesky" },
  { icon: Twitch, href: "https://twitch.tv/themanikdiaries", label: "Twitch" },
  { icon: () => <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>, href: "https://medium.com/@manik23265", label: "Medium" },
  { icon: () => <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M22.351 8.019l-6.37-6.37a5.63 5.63 0 00-7.962 0l-6.37 6.37a5.63 5.63 0 007.962 0l6.37-6.37a5.63 5.63 0 000-7.962zM12 15.953a3.953 3.953 0 110-7.906 3.953 3.953 0 010 7.906z"/></svg>, href: "https://manik007.hashnode.dev/", label: "Hashnode" },
];

import { useSiteContent } from "@/hooks/useSiteContent";

const useTypingAnimation = (words: string[], typingSpeed = 100, deletingSpeed = 60, pauseDuration = 1500) => {
  const [displayText, setDisplayText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;
    const currentWord = words[wordIndex % words.length] || words[0];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentWord.substring(0, displayText.length - 1)
            : currentWord.substring(0, displayText.length + 1)
        );
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return displayText;
};

const Hero = () => {
  const siteContent = useSiteContent();
  const heroRoles = siteContent.hero?.roles || ["Community Manager", "DevRel"];
  const email = siteContent.settings?.email || "hey@themanikdiaries.tech";
  const resumeUrl = siteContent.settings?.resumeUrl;
  const typedRole = useTypingAnimation(heroRoles);

  return (
    <section className="pt-24 sm:pt-28 pb-12 sm:pb-16 px-6 sm:px-10">
      <div className="max-w-3xl mx-auto">
        {/* Intro: photo + name/role. Mobile stacks name-above, image-middle. */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 mb-8">
          <div className="w-full sm:w-auto sm:flex-1 flex flex-col items-center sm:items-start text-center sm:text-left order-1 sm:order-2">
            <p className="font-sans text-xs tracking-[0.2em] text-muted-foreground uppercase mb-2">
              Hi, I am
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-3">
              {siteContent.hero?.name || "Manik"}
            </h1>
            <p className="font-sans text-sm sm:text-base text-muted-foreground whitespace-nowrap flex items-center justify-center sm:justify-start">
              I am {/^[aeiou]/i.test(typedRole) ? "an" : "a"}&nbsp;
              <span className="bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent font-medium">{typedRole}</span>
              <span className="animate-pulse text-foreground">|</span>
            </p>
          </div>
          <div className="w-56 h-56 sm:w-36 sm:h-36 shrink-0 overflow-hidden rounded-2xl border border-border shadow-sm order-2 sm:order-1">
            <img src={profileImg} alt="Manik" width={480} height={480} className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          </div>
        </div>

        {/* What I do, where, and how to reach me */}
        <div className="mb-8 text-center sm:text-left no-justify">
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-foreground leading-snug">
            Community manager and DevRel for developer tools.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            I took <strong>Girls Leading Tech</strong> from an idea to <strong>{STATS.gltMembers} members</strong> across{" "}
            <strong>{STATS.gltColleges} colleges</strong>, hosted <strong>{STATS.podcastsHosted} podcasts</strong>, moderated{" "}
            <strong>{STATS.sessionsModerated} sessions</strong> and hosted <strong>{STATS.eventsHosted} events</strong>.
          </p>
          <p className="mt-3 text-sm text-foreground">
            {STATS.location} · open to community and DevRel roles
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-80"
            >
              <Mail size={16} /> Email me
            </a>
            {resumeUrl && (
              <ResumePdfLink
                url={resumeUrl}
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <FileText size={16} /> Resume (PDF)
              </ResumePdfLink>
            )}
            <Link to="/connect" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted">
              Let’s Connect
            </Link>
          </div>
        </div>

        {/* Socials */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-3 pt-2 border-t border-border">
          <span className="text-xs font-sans tracking-[0.2em] text-muted-foreground uppercase w-full sm:w-auto text-center sm:text-left sm:mr-2">
            Find me on
          </span>
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="social-icon text-muted-foreground transition-colors"
              aria-label={s.label}
            >
              <s.icon size={16} className="sm:w-[18px] sm:h-[18px]" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
