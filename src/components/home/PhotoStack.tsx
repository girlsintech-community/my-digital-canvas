import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import portrait from "@/assets/profile-bw.jpg";
import meetup from "@/assets/community/community-10.webp";
import devfest from "@/assets/community/community-29.webp";
import friends from "@/assets/community/community-13.webp";
import kotlin from "@/assets/community/community-9.webp";

const photos = [
  [portrait, "Manik wearing a GitHub Education lanyard", "In my element!"],
  [meetup, "Attendees smiling at a shared table", "Meetup moments"],
  [devfest, "Manik beside the DevFest sign", "DevFest days"],
  [friends, "Group selfie outdoors", "My people"],
  [kotlin, "Attendees at the KotlinConf Delhi photo booth", "KotlinConf Delhi"],
];

export default function PhotoStack() {
  const [current, setCurrent] = useState(0);
  const move = (step: number) => setCurrent((i) => (i + step + photos.length) % photos.length);
  const [src, alt, caption] = photos[current];
  return (
    <figure className="snapshots" aria-label="Photos from my journey">
      <div className="print-back">
        <img alt="" src={photos[(current + 1) % photos.length][0]} />
      </div>
      <div className="print-front">
        <img key={src} src={src} alt={alt} />
        <figcaption>
          <span aria-live="polite">{caption}</span>
          <button onClick={() => move(-1)} aria-label="Previous photo">
            <ArrowLeft size={19} />
          </button>
          <button onClick={() => move(1)} aria-label="Next photo">
            <ArrowRight size={19} />
          </button>
        </figcaption>
      </div>
      <svg aria-hidden="true" className="smile" viewBox="0 0 92 92">
        <circle cx="46" cy="46" r="44" fill="#ff682e" stroke="white" strokeWidth="4" />
        <g fill="#191711">
          <ellipse cx="35" cy="36" rx="3.6" ry="9" />
          <ellipse cx="56" cy="36" rx="3.6" ry="9" />
          <path
            d="M22 50c9 25 39 25 48 0M19 52l6-4m42 0 6 4"
            stroke="#191711"
            strokeWidth="3.8"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
      <svg
        className="rays"
        aria-hidden="true"
        viewBox="0 0 60 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      >
        <path d="M7 31 12 5M23 37 45 14M30 51 57 45" />
      </svg>
    </figure>
  );
}
