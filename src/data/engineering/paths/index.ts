import type { LearningPath } from "../../schema";
import { electronicsCircuitsPath } from "./electronics-circuits-from-zero";
import { pcbDesignKicadPath } from "./pcb-design-soldering-kicad";
import { mechanicalCadGdtPath } from "./mechanical-design-cad-gdt";
import { materialsStressThermalPath } from "./materials-stress-thermal-engineering";
import { manufacturingCncDfmPath } from "./manufacturing-cnc-3d-printing-dfm";
import { embeddedSystemsPath } from "./embedded-systems-mcu-protocols";
import { roboticsControlPath } from "./robotics-pid-control-actuators";
import { hardwareProductLaunchPath } from "./hardware-product-evt-dvt-pvt-launch";

/**
 * DATA BARREL — Mechanical, Electrical & Hardware Engineering Learning Paths (8 paths · 40 stages).
 * Consumed by: src/data/engineering/index.ts
 */
export const engineeringLearningPaths: LearningPath[] = [
  electronicsCircuitsPath,
  pcbDesignKicadPath,
  mechanicalCadGdtPath,
  materialsStressThermalPath,
  manufacturingCncDfmPath,
  embeddedSystemsPath,
  roboticsControlPath,
  hardwareProductLaunchPath,
];
