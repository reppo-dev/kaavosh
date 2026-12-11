import type { GlossaryCategory } from "../../schema";

/**
 * DATA FILE — Engineering & Hardware Glossary Categories (12 disciplines).
 * Consumed by: src/data/engineering/glossary/index.ts
 */
export const engineeringGlossaryCategories: GlossaryCategory[] = [
  {
    id: "electricity-circuits",
    title: { fa: "برق پایه، مدارها و قانون اهم", en: "Electricity, Circuits & Ohm’s Law" },
    icon: "zap",
    accent: "amber",
  },
  {
    id: "electronics-pcb",
    title: { fa: "الکترونیک، نیمه‌هادی و PCB", en: "Electronics, Semiconductors & PCB" },
    icon: "circuit-board",
    accent: "emerald",
  },
  {
    id: "power-motors",
    title: { fa: "برق قدرت، موتورها و باتری", en: "Power Electronics, Motors & Batteries" },
    icon: "battery-charging",
    accent: "lime",
  },
  {
    id: "mechanics-statics",
    title: { fa: "مکانیک، استاتیک، دینامیک و چرخ‌دنده", en: "Mechanics, Statics, Dynamics & Gears" },
    icon: "cog",
    accent: "indigo",
  },
  {
    id: "materials-strength",
    title: { fa: "مقاومت مصالح و مهندسی مواد", en: "Materials Science & Strength" },
    icon: "layers",
    accent: "rose",
  },
  {
    id: "thermodynamics-fluids",
    title: { fa: "ترمودینامیک، حرارت و مکانیک سیالات", en: "Thermodynamics, Heat & Fluids" },
    icon: "fan",
    accent: "cyan",
  },
  {
    id: "cad-tolerances",
    title: { fa: "طراحی CAD، تلرانس و GD&T", en: "CAD Modeling, Tolerances & GD&T" },
    icon: "ruler",
    accent: "sky",
  },
  {
    id: "manufacturing-cnc",
    title: { fa: "ساخت، CNC، قالب‌سازی و چاپ سه‌بعدی", en: "CNC, Injection Molding & 3D Printing" },
    icon: "factory",
    accent: "amber",
  },
  {
    id: "embedded-sensors",
    title: { fa: "سیستم‌های نهفته، سنسور و پروتکل‌ها", en: "Embedded MCUs, Sensors & Buses" },
    icon: "microchip",
    accent: "violet",
  },
  {
    id: "control-robotics",
    title: { fa: "سیستم‌های کنترل، PID و رباتیک", en: "Control Systems, PID & Robotics" },
    icon: "bot",
    accent: "lime",
  },
  {
    id: "testing-reliability",
    title: { fa: "تست، اسیلوسکوپ، EMC و قابلیت اطمینان", en: "Testing, Oscilloscopes, EMC & Reliability" },
    icon: "shield-alert",
    accent: "rose",
  },
  {
    id: "hardware-product",
    title: { fa: "تولید انبوه سخت‌افزار، DFM و BOM", en: "Hardware Launch, DFM, EVT & BOM" },
    icon: "wrench",
    accent: "emerald",
  },
];
