import type { InterviewField } from "../../schema";
import { electricityCircuitsQuestions } from "./electricity-circuits-ohms-law";
import { electronicsSemiconductorsPcbQuestions } from "./electronics-semiconductors-pcb";
import { powerMotorsBatteriesQuestions } from "./power-electronics-motors-batteries";
import { mechanicsMaterialsStressQuestions } from "./mechanics-gears-materials-stress";
import { thermalFluidsCoolingQuestions } from "./thermal-fluids-cooling-design";
import { cadGdtManufacturingQuestions } from "./cad-gdt-cnc-3d-printing-dfm";
import { embeddedMcuBusesSensorsQuestions } from "./embedded-mcu-buses-sensors";
import { roboticsPidHardwareProductQuestions } from "./robotics-pid-testing-evt-dvt-pvt";

/**
 * DATA BARREL — Mechanical, Electrical & Hardware Engineering Question Bank (8 tracks · 120 Qs).
 * Consumed by: src/data/engineering/index.ts
 */
export const engineeringQuestionFields: InterviewField[] = [
  electricityCircuitsQuestions,
  electronicsSemiconductorsPcbQuestions,
  powerMotorsBatteriesQuestions,
  mechanicsMaterialsStressQuestions,
  thermalFluidsCoolingQuestions,
  cadGdtManufacturingQuestions,
  embeddedMcuBusesSensorsQuestions,
  roboticsPidHardwareProductQuestions,
];
