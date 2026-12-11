import type { GlossaryCategory } from "../../schema";

/**
 * DATA FILE — Music Theory, Persian Radif & Audio Production Glossary Categories (12 categories).
 * Consumed by: src/data/music/glossary/index.ts and /domains/music/glossary
 */
export const musicGlossaryCategories: GlossaryCategory[] = [
  {
    id: "theory-harmony",
    title: { fa: "تئوری موسیقی و هارمونی", en: "Music Theory & Harmony" },
    icon: "music",
    accent: "cyan",
  },
  {
    id: "rhythm-meter",
    title: { fa: "ریتم، متر و گروو", en: "Rhythm, Meter & Groove" },
    icon: "drum",
    accent: "amber",
  },
  {
    id: "melody-ear-training",
    title: { fa: "ملودی، نت‌خوانی و گوش‌سپاری", en: "Melody, Notation & Ear Training" },
    icon: "compass",
    accent: "indigo",
  },
  {
    id: "instruments-orchestration",
    title: { fa: "سازشناسی و ارکستراسیون", en: "Instruments & Orchestration" },
    icon: "guitar",
    accent: "emerald",
  },
  {
    id: "persian-world-music",
    title: { fa: "موسیقی ایرانی، ردیف و مقام", en: "Persian Radif & World Modes" },
    icon: "sparkles",
    accent: "rose",
  },
  {
    id: "acoustics-psychoacoustics",
    title: { fa: "آکوستیک و روان‌پژوهی صدا", en: "Acoustics & Psychoacoustics" },
    icon: "waves",
    accent: "sky",
  },
  {
    id: "recording-microphones",
    title: { fa: "ضبط صدا و میکروفون‌گذاری", en: "Recording & Microphones" },
    icon: "mic",
    accent: "violet",
  },
  {
    id: "daw-midi-production",
    title: { fa: "DAW، میدی و تولید دیجیتال", en: "DAW, MIDI & Production" },
    icon: "layers",
    accent: "indigo",
  },
  {
    id: "synthesis-sound-design",
    title: { fa: "سینتی‌سایزر و طراحی صدا", en: "Synthesis & Sound Design" },
    icon: "audio-waveform",
    accent: "amber",
  },
  {
    id: "mixing-eq-dynamics",
    title: { fa: "میکس، اکولایزر و داینامیکس", en: "Mixing, EQ & Dynamics" },
    icon: "sliders-horizontal",
    accent: "cyan",
  },
  {
    id: "mastering-loudness",
    title: { fa: "مسترینگ، بلندی و استریو", en: "Mastering, Loudness & Stereo" },
    icon: "disc-3",
    accent: "emerald",
  },
  {
    id: "live-sound-music-business",
    title: { fa: "صدابرداری زنده و حقوق موسیقی", en: "Live Sound & Music Rights" },
    icon: "speaker",
    accent: "lime",
  },
];
