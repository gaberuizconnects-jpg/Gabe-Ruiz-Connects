import React, { useState, useEffect, useRef } from "react";
import {
  MonitorPlay,
  Mic2,
  Feather,
  Image as ImageIcon,
  Mail,
  Layout,
  Users,
  ArrowUpRight,
  X,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Send,
} from "lucide-react";

/* ==============================================================================
  DATA & CONTENT MANAGEMENT (The "CMS")
  ==============================================================================
*/
const portfolioData = {
  header: {
    name: "GABE RUIZ",
    title: "Mass Communication",
    subTitle: "Human Connection",
    intro:
      "Exploring the intersections of technology, design, and human connection.",
  },
  sections: {
    video: {
      id: "video",
      title: "Video Projects",
      subtitle: "Editing, Broadcast, Performance",
      color: "#06b6d4", // Cyan
      icon: MonitorPlay,
      content: {
        editing: [
          {
            title: "Neon City Documentary",
            desc: "Lead Editor - A deep dive into urban aesthetics.",
            tag: "Adobe Premiere",
          },
          {
            title: "Tech Review 2024",
            desc: "Color Grading & Motion Graphics.",
            tag: "DaVinci Resolve",
          },
        ],
        camera: [
          {
            title: "Election Night Live",
            desc: "Lead Anchor - 4 hour live broadcast.",
            tag: "Live Broadcast",
          },
          {
            title: "Campus News Weekly",
            desc: "Field Reporter - Student affairs coverage.",
            tag: "Reporting",
          },
        ],
      },
    },
    audio: {
      id: "audio",
      title: "Audio Production",
      subtitle: "Podcasting, Sound Design, Mixing",
      color: "#d946ef", // Fuchsia
      icon: Mic2,
      episodes: [
        {
          title: "The A.E.D.A Logs Ep.1 - SOLARIS",
          duration: "3:34",
          // Using a sample MP3 for demo purposes since local file won't exist
          url: "SOLARIS.mp3",
        },
        { title: "FaculTea Intro Theme", duration: "0:43" },
        { title: "FaculTea Podcast Clip - Dr. Jen Peterson", duration: "0:43" },
      ],
      creative: {
        title: "Noir Atmosphere Pack",
        desc: "A collection of synthesized city sounds for film.",
      },
    },
    writing: {
      id: "writing",
      title: "Writing",
      subtitle: "Journalism, Research, Copy",
      color: "#f43f5e", // Rose
      icon: Feather,
      academic: [
        {
          title: "The Evolution of Digital Rhetoric",
          summary: "A 20-page thesis on modern communication styles.",
        },
        {
          title: "Media Law & Ethics Case Study",
          summary: "Analyzing the impact of AI on copyright law.",
        },
      ],
      creative: [
        {
          title: "Midnight in the Server Room",
          summary: "A cyberpunk short story exploring consciousness.",
        },
        {
          title: "Echoes of Silicon",
          summary: "An anthology of tech-focused poetry.",
        },
      ],
    },
    gallery: {
      id: "gallery",
      title: "Visual Gallery",
      subtitle: "Photography & Digital Art",
      color: "#f97316", // Orange
      icon: ImageIcon,
      categories: [
        {
          name: "Pattern Design",
          images: [
            "Artboard Star Tablet.png",
            "Artboard Color Lasagna.png",
            "Artboard Matrix.png",
            "Artboard School Trip.png",
          ],
        },
        { name: "Star Tablet", images: ["gradient-port-1", "gradient-port-2"] },
        { name: "Abstract", images: ["gradient-6", "gradient-7"] },
        { name: "Event Coverage", images: ["gradient-8", "gradient-1"] },
        { name: "Event Coverage", images: ["gradient-8", "gradient-1"] },
      ],
    },
    human: {
      id: "human",
      title: "Human Relations",
      subtitle: "Networking, Interviews, Community",
      color: "#4f46e5", // Indigo
      icon: Users,
      items: [
        {
          title: "Community Outreach Lead",
          role: "Organizer",
          desc: "Coordinated volunteer events for 200+ students.",
        },
        {
          title: "The Interview Series",
          role: "Host",
          desc: "Conversations with local industry leaders.",
        },
        {
          title: "Campus Mentorship",
          role: "Mentor",
          desc: "Guiding first-year media students.",
        },
      ],
    },
    editorial: {
      id: "editorial",
      title: "Editorial",
      color: "#eab308", // Yellow
      icon: Layout,
      roles: [
        {
          org: "The Collegian Reporter",
          role: "Editor-in-Chief",
          desc: "Manage Student News Stories, oversee content development, editing and publication of articles",
          link: "https://wordpress.morningside.edu/thecr/",
        },
        {
          org: "Unification of Individuals: Walt Whitman's Literary Legacy",
          role: "Design Editor",
          desc: "Layout & typography for Osborn's undergraduate research (Morningside Review)",
          link: "https://drive.google.com/file/d/1oRWPoqrV-8YNa08U2TIPWAuu0KmxMEj3/view",
        },
      ],
    },
    contact: {
      id: "contact",
      title: "Contact",
      subtitle: "Get in touch",
      color: "#10b981", // Emerald
      icon: Mail,
    },
  },
};

/* ==============================================================================
  UI COMPONENTS
  ==============================================================================
*/

// --- 1. FUNCTIONAL Audio Player ---
const AudioPlayer = ({ track, color }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.load();
    }
  }, [track]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setCurrentTime(current);
      if (total) {
        setProgress((current / total) * 100);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    const newProgress = e.target.value;
    setProgress(newProgress);
    if (audioRef.current && duration) {
      const newTime = (newProgress / 100) * duration;
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="bg-white/5 rounded-xl p-6 border border-white/10 backdrop-blur-md">
      <audio
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-black shadow-lg transition-transform ${
              isPlaying ? "scale-110" : "scale-100"
            }`}
            style={{ backgroundColor: color }}
          >
            <Mic2 size={20} />
          </div>
          <div className="overflow-hidden">
            <div className="text-white font-bold text-sm truncate pr-4">
              Now Playing
            </div>
            <div className="text-white/60 text-xs truncate font-mono">
              {track.title}
            </div>
          </div>
        </div>
      </div>

      <div className="h-8 flex items-end gap-1 mb-4 opacity-70 justify-between px-2">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="w-1 bg-current rounded-full transition-all duration-300"
            style={{
              height: isPlaying
                ? `${Math.max(20, Math.random() * 100)}%`
                : "20%",
              backgroundColor: isPlaying ? color : "#334155",
              opacity: isPlaying ? 1 : 0.5,
              transition: "height 0.2s ease, background-color 0.5s ease",
            }}
          />
        ))}
      </div>

      <div className="mb-2 flex items-center gap-3">
        <span className="text-[10px] font-mono text-slate-400 w-8 text-right">
          {formatTime(currentTime)}
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-white"
          style={{ accentColor: color }}
        />
        <span className="text-[10px] font-mono text-slate-400 w-8">
          {formatTime(duration)}
        </span>
      </div>

      <div className="flex items-center justify-center gap-8 mt-4">
        <SkipBack
          size={20}
          className="text-slate-400 hover:text-white cursor-pointer hover:scale-110 transition-transform"
          onClick={() => {
            if (audioRef.current) audioRef.current.currentTime -= 10;
          }}
        />
        <button
          onClick={togglePlay}
          className="w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-xl"
          style={{ backgroundColor: color, color: "#000" }}
        >
          {isPlaying ? (
            <Pause size={24} fill="currentColor" />
          ) : (
            <Play size={24} fill="currentColor" className="ml-1" />
          )}
        </button>
        <SkipForward
          size={20}
          className="text-slate-400 hover:text-white cursor-pointer hover:scale-110 transition-transform"
          onClick={() => {
            if (audioRef.current) audioRef.current.currentTime += 10;
          }}
        />
      </div>
    </div>
  );
};

// --- 2. Simple Image Carousel (UPDATED FOR REAL IMAGES) ---
const SimpleCarousel = ({ items, color }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % items.length);
  const prev = () =>
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);

  const currentItem = items[currentIndex];
  // Check if the item is one of our old placeholders
  const isPlaceholder = currentItem.startsWith("gradient");

  return (
    <div className="relative group aspect-video bg-slate-900 rounded-xl overflow-hidden border border-white/10">
      {/* LOGIC: Show Image if real, or Gradient if placeholder */}
      {isPlaceholder ? (
        <div
          className="w-full h-full transition-all duration-500 transform"
          style={{
            background: `linear-gradient(45deg, #0a0a0a, ${color}40, #0a0a0a)`,
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-xs text-white/50 tracking-widest">
              IMG_ASSET_0{currentIndex + 1}
            </span>
          </div>
        </div>
      ) : (
        <img
          src={currentItem}
          alt="Gallery Asset"
          className="w-full h-full object-cover"
        />
      )}

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
        {items.map((_, idx) => (
          <div
            key={idx}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              idx === currentIndex ? "w-4" : "opacity-50"
            }`}
            style={{ backgroundColor: idx === currentIndex ? color : "#fff" }}
          />
        ))}
      </div>
    </div>
  );
};

// --- 3. The Neon Card (Your Core Aesthetic Component) ---
const NeonCard = ({ item, onClick, className = "" }) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = item.icon;

  const dynamicStyle = {
    borderColor: item.color,
    boxShadow: isHovered
      ? `0 0 20px ${item.color}40, inset 0 0 10px ${item.color}10`
      : `0 0 0px ${item.color}00`,
    transform: isHovered ? "scale(1.02)" : "scale(1)",
  };

  return (
    <div
      onClick={() => onClick(item)}
      className={`
        group relative p-6 rounded-3xl 
        bg-[#0a0a0a] border border-opacity-40 
        transition-all duration-500 ease-out 
        flex flex-col justify-between overflow-hidden
        cursor-pointer
        ${className}
      `}
      style={dynamicStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="absolute -right-20 -top-20 w-64 h-64 rounded-full opacity-10 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
        style={{ backgroundColor: item.color }}
      />

      <div className="relative z-10 flex justify-between items-start">
        <div
          className="p-3 rounded-full bg-black/50 border border-white/10 backdrop-blur-sm text-white"
          style={{ color: item.color }}
        >
          <Icon size={24} />
        </div>
        <ArrowUpRight
          className="transition-all duration-300 transform translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0"
          color={item.color}
          size={24}
        />
      </div>

      <div className="relative z-10 mt-6">
        <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">
          {item.title}
        </h3>
        <p
          className="text-sm font-medium opacity-60 transition-colors duration-300"
          style={{ color: isHovered ? item.color : "#94a3b8" }}
        >
          {item.subtitle}
        </p>
        <div
          className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-700 ease-out opacity-70"
          style={{ backgroundColor: item.color }}
        />
      </div>
    </div>
  );
};

// --- 4. Content Renderer (The Modal Internals) ---
const ContentRenderer = ({ section }) => {
  const [currentTrack, setCurrentTrack] = useState(
    section.id === "audio" && section.episodes ? section.episodes[0] : null
  );
  const [lightboxImg, setLightboxImg] = useState(null);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // !IMPORTANT: Change this email to your real email address
    const myEmail = "gabe.ruiz.connects@gmail.com";
    const subject = encodeURIComponent(
      `Portfolio Contact: ${contactForm.name}`
    );
    const body = encodeURIComponent(
      `${contactForm.message}\n\nFrom: ${contactForm.email}`
    );

    // Check if window exists (safe for all environments) and use window.open instead of location.href
    if (typeof window !== "undefined") {
      window.open(`mailto:${myEmail}?subject=${subject}&body=${body}`, "_self");
    }
  };

  switch (section.id) {
    case "video":
      return (
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span
                className="w-2 h-8 rounded-full"
                style={{ backgroundColor: section.color }}
              ></span>
              Editing Projects
            </h4>
            <div className="space-y-4">
              {section.content.editing.map((item, i) => (
                <div
                  key={i}
                  className="bg-white/5 p-4 rounded-xl border border-white/10 hover:border-white/30 transition-colors cursor-pointer group"
                >
                  <div className="aspect-video bg-black/40 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play size={20} fill="white" />
                    </div>
                  </div>
                  <h5 className="font-bold text-white">{item.title}</h5>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span
                className="w-2 h-8 rounded-full"
                style={{ backgroundColor: section.color }}
              ></span>
              On-Camera Work
            </h4>
            <div className="space-y-4">
              {section.content.camera.map((item, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/10"
                >
                  <div className="w-16 h-16 bg-slate-800 rounded-lg flex-shrink-0" />
                  <div>
                    <h5 className="font-bold text-white">{item.title}</h5>
                    <p className="text-sm text-slate-400 mb-2">{item.desc}</p>
                    <span className="text-xs font-mono px-2 py-1 rounded bg-slate-800 text-slate-300">
                      {item.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "audio":
      return (
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-bold text-white mb-6">
              Latest Episodes
            </h4>
            <div className="space-y-3">
              {section.episodes.map((ep, i) => (
                <div
                  key={i}
                  onClick={() => ep.url && setCurrentTrack(ep)}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-colors cursor-pointer ${
                    currentTrack === ep
                      ? "bg-white/10 border-white/30"
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-black/40 text-slate-400">
                      {currentTrack === ep ? (
                        <Mic2 size={14} className="text-fuchsia-400" />
                      ) : (
                        <Play size={14} fill="currentColor" />
                      )}
                    </div>
                    <span className="text-sm font-medium text-slate-200">
                      {ep.title}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-500">
                    {ep.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <h4 className="text-xl font-bold text-white">Now Playing</h4>
            {currentTrack && currentTrack.url ? (
              <AudioPlayer track={currentTrack} color={section.color} />
            ) : (
              <div className="p-6 rounded-2xl border border-dashed border-white/20 bg-black/20 text-center py-12">
                <p className="text-slate-500">Select a track to play</p>
              </div>
            )}

            <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10">
              <h5 className="text-sm font-bold text-white mb-1">
                {section.creative.title}
              </h5>
              <p className="text-xs text-slate-400">{section.creative.desc}</p>
            </div>
          </div>
        </div>
      );

    case "gallery":
      return (
        <div className="grid md:grid-cols-2 gap-6">
          {section.categories.map((cat, i) => (
            <div key={i} className="space-y-2">
              <h5 className="text-sm font-mono text-slate-400 uppercase tracking-widest">
                {cat.name}
              </h5>
              <SimpleCarousel items={cat.images} color={section.color} />
            </div>
          ))}
        </div>
      );

    case "writing":
      return (
        <div className="grid md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="pr-0 md:pr-8">
            <h4 className="text-2xl font-light text-white mb-6">Academic</h4>
            <div className="space-y-6">
              {section.academic.map((paper, i) => (
                <div key={i} className="group cursor-pointer">
                  <h5 className="text-lg font-bold text-white group-hover:underline decoration-1 underline-offset-4 decoration-slate-500">
                    {paper.title}
                  </h5>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    {paper.summary}
                  </p>
                  <div
                    className="mt-3 text-xs font-mono uppercase tracking-wider opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{ color: section.color }}
                  >
                    Read Analysis →
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-8 md:pt-0 md:pl-8">
            <h4 className="text-2xl font-light text-white mb-6">Creative</h4>
            <div className="space-y-6">
              {section.creative.map((story, i) => (
                <div key={i} className="group cursor-pointer">
                  <h5 className="text-lg font-bold text-white group-hover:underline decoration-1 underline-offset-4 decoration-slate-500">
                    {story.title}
                  </h5>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    {story.summary}
                  </p>
                  <div
                    className="mt-3 text-xs font-mono uppercase tracking-wider opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{ color: section.color }}
                  >
                    Read Story →
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "contact":
      return (
        <div className="max-w-xl mx-auto">
          <form className="space-y-4" onSubmit={handleContactSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-mono text-slate-500"
                >
                  IDENTIFIER
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Name"
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, name: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-mono text-slate-500"
                >
                  RETURN ADDRESS
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="Email"
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, email: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label
                htmlFor="contact-message"
                className="text-xs font-mono text-slate-500"
              >
                TRANSMISSION
              </label>
              <textarea
                id="contact-message"
                rows={6}
                placeholder="Message content..."
                value={contactForm.message}
                onChange={(e) =>
                  setContactForm({ ...contactForm, message: e.target.value })
                }
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2 group"
            >
              <span>Send Transmission</span>
              <Send
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </form>
        </div>
      );

    default:
      // Fallback for sections like Human Relations / Editorial where we render a generic list
      return (
        <div className="grid md:grid-cols-2 gap-6">
          {(section.items || section.roles || []).map((item, i) => {
            // Define the visual content of the card
            const cardContent = (
              <>
                <h5 className="text-xl font-bold text-white mb-1">
                  {item.title || item.org}
                </h5>
                <div
                  className="text-sm font-mono mb-4 opacity-80"
                  style={{ color: section.color }}
                >
                  {item.role || "Role"}
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </>
            );

            // Conditional rendering: If there is a link, render as an anchor tag
            if (item.link) {
              return (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-white/30 transition-colors cursor-pointer flex flex-col justify-between relative overflow-hidden"
                >
                  {cardContent}
                  {/* External link indicator */}
                  <ArrowUpRight
                    size={20}
                    className="absolute top-4 right-4 text-slate-500 group-hover:text-white transition-all transform group-hover:scale-110"
                  />
                </a>
              );
            }

            // If no link, render as a static div (e.g., Human Relations items)
            return (
              <div
                key={i}
                className="bg-white/5 p-6 rounded-2xl border border-white/10"
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      );
  }
};

/* ==============================================================================
  MAIN APP COMPONENT
  ==============================================================================
*/
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeSection) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [activeSection]);

  return (
    <div className="min-h-screen w-full bg-[#030303] text-slate-200 p-4 md:p-8 lg:p-12 font-sans selection:bg-white/20">
      {/* 1. Header */}
      <div className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-8">
        <div>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-600 mb-2">
            {portfolioData.header.name}
          </h1>
          <h2 className="text-lg md:text-2xl font-light text-slate-400 tracking-[0.2em] uppercase mb-4">
            {portfolioData.header.title}{" "}
            <span className="text-slate-700 mx-2">//</span>{" "}
            {portfolioData.header.subTitle}
          </h2>
          <p className="text-slate-500 max-w-md text-sm leading-relaxed font-mono">
            {portfolioData.header.intro}
          </p>
        </div>
        <div className="mt-8 md:mt-0 flex flex-col items-end">
          <div className="flex items-center gap-2 mb-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400 font-mono text-xs">
              SYSTEM ONLINE
            </span>
          </div>
          <div className="text-xs text-slate-600 font-mono">V.2.0.4 [NEON]</div>
        </div>
      </div>

      {/* 2. Bento Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[280px] gap-6 mb-24">
        {/* Row 1 */}
        <NeonCard
          item={portfolioData.sections.video}
          onClick={setActiveSection}
          className="lg:col-span-2"
        />
        <NeonCard
          item={portfolioData.sections.audio}
          onClick={setActiveSection}
        />
        <NeonCard
          item={portfolioData.sections.writing}
          onClick={setActiveSection}
        />

        {/* Row 2 */}
        <NeonCard
          item={portfolioData.sections.gallery}
          onClick={setActiveSection}
          className="lg:row-span-2"
        />
        <NeonCard
          item={portfolioData.sections.human}
          onClick={setActiveSection}
          className="lg:col-span-2"
        />
        <NeonCard
          item={portfolioData.sections.editorial}
          onClick={setActiveSection}
        />

        {/* Row 3 - Contact & Meta */}
        <div className="md:col-span-2 lg:col-span-2 bg-gradient-to-br from-slate-900 to-black rounded-3xl p-8 border border-white/5 flex flex-col justify-center relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-purple-400 mb-3">
              <Cpu size={16} />
              <span className="text-xs font-mono uppercase tracking-widest">
                Meta Architecture
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-lg">
              This digital environment was architected through a symbiotic
              relationship between human creativity and artificial intelligence.
              It serves as a living proof of concept for modern
              rapid-prototyping workflows, demonstrating technical literacy
              beyond simple prompting.
            </p>
          </div>
          <div className="absolute right-0 top-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-colors"></div>
        </div>

        <NeonCard
          item={portfolioData.sections.contact}
          onClick={setActiveSection}
          className="lg:col-span-1"
        />
      </div>

      {/* 3. Footer */}
      <footer className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-600 text-xs font-mono">
        <div>© 2025 GABE RUIZ. ALL RIGHTS RESERVED.</div>
        <div className="mt-2 md:mt-0">DESIGNED WITH REACT & TAILWIND</div>
      </footer>

      {/* 4. Modal Overlay */}
      {activeSection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xl transition-opacity duration-300"
            onClick={() => setActiveSection(null)}
          />

          {/* Modal Content */}
          <div
            className="relative w-full max-w-5xl h-full md:h-auto md:max-h-[90vh] bg-[#0f0f0f] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-300"
            style={{ boxShadow: `0 0 50px ${activeSection.color}20` }}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#0a0a0a]">
              <div className="flex items-center gap-4">
                <div
                  className="p-3 rounded-full bg-white/5 text-white"
                  style={{ color: activeSection.color }}
                >
                  <activeSection.icon size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {activeSection.title}
                  </h2>
                  <p
                    className="text-sm font-mono opacity-60"
                    style={{ color: activeSection.color }}
                  >
                    {activeSection.subtitle}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveSection(null)}
                className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
              <ContentRenderer section={activeSection} />
            </div>

            {/* Modal Footer (Decorative) */}
            <div
              className="h-2 w-full"
              style={{ backgroundColor: activeSection.color, opacity: 0.5 }}
            />
          </div>
        </div>
      )}

      {/* Global CSS for scrollbar hiding in modal. 
          Use dangerouslySetInnerHTML to safely inject raw CSS string in React. */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0a0a0a; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #333; 
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #555; 
        }
      `,
        }}
      />
    </div>
  );
}
