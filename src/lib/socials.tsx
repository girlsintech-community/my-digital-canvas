import { Calendar, Github, Instagram, Linkedin, Send, Twitch, Twitter, Youtube } from "lucide-react";

export const FOOTER_SOCIALS = [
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
