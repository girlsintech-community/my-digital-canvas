import type React from "react";
import { BookOpen, MapPin, Wrench, Heart, Music, Utensils, Gamepad2, Sparkles } from "lucide-react";

type LifeSection = {
  title: string;
  slug: string;
  icon: any;
  description: string;
  content: React.ReactNode;
};

export const LIFE_SECTIONS: LifeSection[] = [
  {
    title: "Interests",
    slug: "interests",
    icon: Sparkles,
    description: "Things that spark my curiosity.",
    content: (
      <ul className="mt-4 space-y-1">
        <li className="text-sm text-foreground">Travelling to new places</li>
        <li className="text-sm text-foreground">Treks & Hiking</li>
        <li className="text-sm text-foreground">Meeting new people</li>
      </ul>
    ),
  },
  {
    title: "Hobbies",
    slug: "hobbies",
    icon: Gamepad2,
    description: "What I enjoy doing in my free time.",
    content: (
      <ul className="mt-4 space-y-1">
        <li className="text-sm text-foreground">Reading</li>
        <li className="text-sm text-foreground">Writing</li>
        <li className="text-sm text-foreground">Speaking</li>
        <li className="text-sm text-foreground">Listening to Music</li>
        <li className="text-sm text-foreground">Star Gazing</li>
        <li className="text-sm text-foreground">Walk in Nature</li>
      </ul>
    ),
  },
  {
    title: "Places I Have Been To",
    slug: "travel",
    icon: MapPin,
    description: "States and trails I have explored.",
    content: (
      <div className="mt-4 space-y-3">
        <div>
          <p className="text-xs font-semibold text-primary mb-1">States Covered</p>
          <p className="text-sm text-foreground leading-relaxed">
            Punjab, Haryana, Uttarakhand, Uttar Pradesh, Chandigarh, Himachal Pradesh, Jammu & Kashmir, Gujarat, Rajasthan, Delhi
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold text-primary mb-1">Treks & Trails</p>
          <ul className="space-y-1">
            <li className="text-sm text-foreground">Triund Trek</li>
            <li className="text-sm text-foreground">Karol Tibba Trek</li>
            <li className="text-sm text-foreground">Nature Trail</li>
            <li className="text-sm text-foreground">Sukhna Lake</li>
            <li className="text-sm text-foreground">Vaishno Devi Trek</li>
            <li className="text-sm text-foreground">Bhairo Nath Trek</li>
            <li className="text-sm text-foreground">Gilbert Trail</li>
            <li className="text-sm text-foreground">Jaku Temple Trek</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    title: "Bookshelf",
    slug: "bookshelf",
    icon: BookOpen,
    description: "Books I have read or am currently reading.",
    content: (
      <ul className="mt-4 space-y-1">
        {[
          "Atomic Habits", "The Alchemist", "How to Win Friends & Influence People",
          "The Courage to Be Disliked", "The Leader in You",
          "The 22 Immutable Laws of Marketing", "How to Stop Worrying and Start Living",
          "Ikigai", "Anyone Can Build a Community", "The Monk Who Sold His Ferrari",
          "The Art of Saying No", "Powerful Focus", "Rich Dad Poor Dad",
          "Diary of a Wimpy Kid: The Third Wheel", "Think and Grow Rich",
          "Living Wisdom of the Tao", "Chanakya Neeti",
          "The Almanack of Naval Ravikant", "How to Enjoy Your Life and Your Job",
          "How to Read People Like a Book",
        ].map((b) => (
          <li key={b} className="text-sm text-foreground">{b}</li>
        ))}
      </ul>
    ),
  },
  {
    title: "Tools I Use Daily",
    slug: "tools",
    icon: Wrench,
    description: "The tools that power my everyday workflow.",
    content: (
      <ul className="mt-4 space-y-1">
        <li className="text-sm text-foreground">Canva</li>
        <li className="text-sm text-foreground">ChatGPT</li>
        <li className="text-sm text-foreground">Antigravity</li>
        <li className="text-sm text-foreground">Lovable</li>
        <li className="text-sm text-foreground">Google Calendar</li>
        <li className="text-sm text-foreground">Google Keep</li>
      </ul>
    ),
  },
  {
    title: "Happy Moments",
    slug: "happy-moments",
    icon: Heart,
    description: "Memories and milestones that made me smile.",
    content: (
      <ul className="mt-4 space-y-2">
        <li className="text-sm text-foreground">
          <strong>Shruti</strong>, my junior in 1st year, wrote a poem for me.
        </li>
        <li className="text-sm text-foreground">
          <strong>Gurvinder</strong>, a 1st year student, made a sketch of me and surprised me by showing it.
        </li>
      </ul>
    ),
  },
  {
    title: "Favourite Food & Beverages",
    slug: "food",
    icon: Utensils,
    description: "Comfort food, go-to snacks, and favourite drinks.",
    content: (
      <ul className="mt-4 space-y-1">
        <li className="text-sm text-foreground">Home-made food</li>
        <li className="text-sm text-foreground">Water</li>
      </ul>
    ),
  },
  {
    title: "Music & Podcasts I Love",
    slug: "music-and-podcasts",
    icon: Music,
    description: "Playlists, artists, and podcasts on repeat.",
    content: (
      <div className="mt-4 space-y-2">
        <div>
          <p className="text-xs font-semibold text-primary mb-1">Music</p>
          <p className="text-sm text-foreground">Romantic & Indian Retro</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-primary mb-1">Podcasts</p>
          <p className="text-sm text-foreground">Raj Shamani</p>
        </div>
      </div>
    ),
  },
];

