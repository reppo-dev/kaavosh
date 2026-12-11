import type * as React from "react";
import type { VisualKind } from "@/data/schema";
import { HttpRequestExplainer } from "./HttpRequest";
import { EventLoopExplainer } from "./EventLoop";
import { ReactRenderExplainer } from "./ReactRender";
import { DomRenderExplainer } from "./DomRender";
import { GitFlowExplainer } from "./GitFlow";
import { DockerContainersExplainer } from "./DockerContainers";
import { AuthJwtExplainer } from "./AuthJwt";
import { SqlJoinExplainer } from "./SqlJoin";
import { EncryptionExplainer } from "./Encryption";
import { MlTrainingExplainer } from "./MlTraining";
import { CiCdPipelineExplainer } from "./CiCdPipeline";
import { MobileLifecycleExplainer } from "./MobileLifecycle";
import { BinarySearchExplainer } from "./BinarySearch";
import { SortingExplainer } from "./Sorting";
import { StackQueueExplainer } from "./StackQueue";
import { HashTableExplainer } from "./HashTable";
import { LinkedListExplainer } from "./LinkedList";
import { GraphTraversalExplainer } from "./GraphTraversal";
import { MemoizationExplainer } from "./Memoization";
import { TrieExplainer } from "./Trie";
import { StarMethodExplainer } from "./StarMethod";
import { JsxFlowExplainer } from "./JsxFlow";
import { HooksFlowExplainer } from "./HooksFlow";
import { ReduxFlowExplainer } from "./ReduxFlow";
import { PromiseAsyncExplainer } from "./PromiseAsync";
import { ScopeClosureExplainer } from "./ScopeClosure";
import { CssCascadeExplainer } from "./CssCascade";
import { CacheFlowExplainer } from "./CacheFlow";
import { LoadBalanceExplainer } from "./LoadBalance";
import { K8sClusterExplainer } from "./K8sCluster";
import { LlmFlowExplainer } from "./LlmFlow";
import { WidgetTreeExplainer } from "./WidgetTree";
import { HeapSiftExplainer } from "./HeapSift";
import { SqlQueryExplainer } from "./SqlQuery";
import { ArrayOpsExplainer } from "./ArrayOps";
import { TestPyramidExplainer } from "./TestPyramid";
import { EtlPipelineExplainer } from "./EtlPipeline";
import { OsMemoryExplainer } from "./OsMemory";
import { GameLoopExplainer } from "./GameLoop";
import { MessageQueueExplainer } from "./MessageQueue";
import { RagPipelineExplainer } from "./RagPipeline";
import { EmbeddedIoExplainer } from "./EmbeddedIo";
import { BlockchainConsensusExplainer } from "./BlockchainConsensus";
import { FootballHalfSpaceExplainer } from "./sports/FootballHalfSpace";
import { TrainingZonesExplainer } from "./sports/TrainingZones";
import { ProgressiveOverloadExplainer } from "./sports/ProgressiveOverload";
import { BasketballPickRollExplainer } from "./sports/BasketballPickRoll";
import { CurlingHouseHammerExplainer } from "./sports/CurlingHouseHammer";
import { FencingPriorityExplainer } from "./sports/FencingPriority";
import { F1UndercutDrsExplainer } from "./sports/F1UndercutDrs";
import { ClimbingGradesEnergyExplainer } from "./sports/ClimbingGradesEnergy";
import { CompoundInterestExplainer } from "./finance/CompoundInterest";
import { ThreeStatementsExplainer } from "./finance/ThreeStatements";
import { YieldCurveExplainer } from "./finance/YieldCurve";
import { BondPriceYieldExplainer } from "./finance/BondPriceYield";
import { RiskReturnFrontierExplainer } from "./finance/RiskReturnFrontier";
import { OptionPayoffExplainer } from "./finance/OptionPayoff";
import { CentralBankTransmissionExplainer } from "./finance/CentralBankTransmission";
import { ValuationMultiplesExplainer } from "./finance/ValuationMultiples";
import { DrugHalfLifeExplainer } from "./medicine/DrugHalfLife";
import { ImmuneResponseExplainer } from "./medicine/ImmuneResponse";
import { DiagnosticMatrixExplainer } from "./medicine/DiagnosticMatrix";
import { CardiacCycleExplainer } from "./medicine/CardiacCycle";
import { GlucoseInsulinCurveExplainer } from "./medicine/GlucoseInsulinCurve";
import { SleepArchitectureExplainer } from "./medicine/SleepArchitecture";
import { ClinicalTrialFunnelExplainer } from "./medicine/ClinicalTrialFunnel";
import { OxygenHemoglobinExplainer } from "./medicine/OxygenHemoglobin";
import { VisualHierarchyExplainer } from "./design/VisualHierarchy";
import { GridSpacingSystemExplainer } from "./design/GridSpacingSystem";
import { TypographyAnatomyExplainer } from "./design/TypographyAnatomy";
import { ColorContrastWcagExplainer } from "./design/ColorContrastWcag";
import { GestaltPrinciplesExplainer } from "./design/GestaltPrinciples";
import { UxLawsFittsHickExplainer } from "./design/UxLawsFittsHick";
import { MotionEasingCurvesExplainer } from "./design/MotionEasingCurves";
import { ArchitecturalSectionLightExplainer } from "./design/ArchitecturalSectionLight";
import { UnitEconomicsLtvCacExplainer } from "./business/UnitEconomicsLtvCac";
import { FunnelVsGrowthLoopExplainer } from "./business/FunnelVsGrowthLoop";
import { RetentionCohortCurveExplainer } from "./business/RetentionCohortCurve";
import { RicePrioritizationExplainer } from "./business/RicePrioritization";
import { OkrCascadeAlignmentExplainer } from "./business/OkrCascadeAlignment";
import { CapTableVestingCliffExplainer } from "./business/CapTableVestingCliff";
import { SupplyChainBullwhipExplainer } from "./business/SupplyChainBullwhip";
import { NegotiationZopaBatnaExplainer } from "./business/NegotiationZopaBatna";
import { MaillardHeatZonesExplainer } from "./culinary/MaillardHeatZones";
import { EmulsionStabilityExplainer } from "./culinary/EmulsionStability";
import { FlavorBalanceMatrixExplainer } from "./culinary/FlavorBalanceMatrix";
import { SourdoughHydrationGlutenExplainer } from "./culinary/SourdoughHydrationGluten";
import { CoffeeExtractionChartExplainer } from "./culinary/CoffeeExtractionChart";
import { EspressoDialInExplainer } from "./culinary/EspressoDialIn";
import { CoffeeRoastCurveExplainer } from "./culinary/CoffeeRoastCurve";
import { FoodSafetyTempZonesExplainer } from "./culinary/FoodSafetyTempZones";
import { CircleOfFifthsHarmonyExplainer } from "./music/CircleOfFifthsHarmony";
import { IntervalsScalesModesExplainer } from "./music/IntervalsScalesModes";
import { RhythmMeterPolyrhythmExplainer } from "./music/RhythmMeterPolyrhythm";
import { HarmonicOvertonesTimbreExplainer } from "./music/HarmonicOvertonesTimbre";
import { AdsrEnvelopeSynthesisExplainer } from "./music/AdsrEnvelopeSynthesis";
import { EqFrequencySpectrumExplainer } from "./music/EqFrequencySpectrum";
import { AudioCompressionDynamicsExplainer } from "./music/AudioCompressionDynamics";
import { StereoFieldLufsMasteringExplainer } from "./music/StereoFieldLufsMastering";
import { OhmsLawPowerCircuitExplainer } from "./engineering/OhmsLawPowerCircuit";
import { PwmDutyCycleSignalsExplainer } from "./engineering/PwmDutyCycleSignals";
import { StressStrainMaterialsExplainer } from "./engineering/StressStrainMaterials";
import { TorqueGearRatioMechanicsExplainer } from "./engineering/TorqueGearRatioMechanics";
import { PidControlLoopResponseExplainer } from "./engineering/PidControlLoopResponse";
import { HeatTransferThermalStackExplainer } from "./engineering/HeatTransferThermalStack";
import { GdtToleranceFitStackupExplainer } from "./engineering/GdtToleranceFitStackup";
import { HardwareEvtDvtPvtPipelineExplainer } from "./engineering/HardwareEvtDvtPvtPipeline";

export const explainerRegistry: Record<VisualKind, React.ComponentType | null> = {
  "http-request": HttpRequestExplainer,
  "event-loop": EventLoopExplainer,
  "react-render": ReactRenderExplainer,
  "dom-render": DomRenderExplainer,
  "git-flow": GitFlowExplainer,
  "docker-containers": DockerContainersExplainer,
  "auth-jwt": AuthJwtExplainer,
  "sql-join": SqlJoinExplainer,
  encryption: EncryptionExplainer,
  "ml-training": MlTrainingExplainer,
  "ci-cd-pipeline": CiCdPipelineExplainer,
  "mobile-lifecycle": MobileLifecycleExplainer,
  "binary-search": BinarySearchExplainer,
  sorting: SortingExplainer,
  "stack-queue": StackQueueExplainer,
  "hash-table": HashTableExplainer,
  "linked-list": LinkedListExplainer,
  "graph-traversal": GraphTraversalExplainer,
  "memoization-dp": MemoizationExplainer,
  trie: TrieExplainer,
  "star-method": StarMethodExplainer,
  "jsx-flow": JsxFlowExplainer,
  "hooks-flow": HooksFlowExplainer,
  "redux-flow": ReduxFlowExplainer,
  "promise-async": PromiseAsyncExplainer,
  "scope-closure": ScopeClosureExplainer,
  "css-cascade": CssCascadeExplainer,
  "cache-flow": CacheFlowExplainer,
  "load-balance": LoadBalanceExplainer,
  "k8s-cluster": K8sClusterExplainer,
  "llm-flow": LlmFlowExplainer,
  "widget-tree": WidgetTreeExplainer,
  "sql-query": SqlQueryExplainer,
  "heap-sift": HeapSiftExplainer,
  "array-ops": ArrayOpsExplainer,
  "test-pyramid": TestPyramidExplainer,
  "etl-pipeline": EtlPipelineExplainer,
  "os-memory": OsMemoryExplainer,
  "game-loop": GameLoopExplainer,
  "message-queue": MessageQueueExplainer,
  "rag-pipeline": RagPipelineExplainer,
  "embedded-io": EmbeddedIoExplainer,
  "blockchain-consensus": BlockchainConsensusExplainer,
  "football-half-space": FootballHalfSpaceExplainer,
  "training-zones": TrainingZonesExplainer,
  "progressive-overload": ProgressiveOverloadExplainer,
  "basketball-pick-roll": BasketballPickRollExplainer,
  "curling-house-hammer": CurlingHouseHammerExplainer,
  "fencing-priority": FencingPriorityExplainer,
  "f1-undercut-drs": F1UndercutDrsExplainer,
  "climbing-grades-energy": ClimbingGradesEnergyExplainer,
  "compound-interest": CompoundInterestExplainer,
  "three-statements": ThreeStatementsExplainer,
  "yield-curve": YieldCurveExplainer,
  "bond-price-yield": BondPriceYieldExplainer,
  "risk-return-frontier": RiskReturnFrontierExplainer,
  "option-payoff": OptionPayoffExplainer,
  "central-bank-transmission": CentralBankTransmissionExplainer,
  "valuation-multiples": ValuationMultiplesExplainer,
  "drug-half-life": DrugHalfLifeExplainer,
  "immune-response": ImmuneResponseExplainer,
  "diagnostic-matrix": DiagnosticMatrixExplainer,
  "cardiac-cycle": CardiacCycleExplainer,
  "glucose-insulin-curve": GlucoseInsulinCurveExplainer,
  "sleep-architecture": SleepArchitectureExplainer,
  "clinical-trial-funnel": ClinicalTrialFunnelExplainer,
  "oxygen-hemoglobin": OxygenHemoglobinExplainer,
  "visual-hierarchy": VisualHierarchyExplainer,
  "grid-spacing-system": GridSpacingSystemExplainer,
  "typography-anatomy": TypographyAnatomyExplainer,
  "color-contrast-wcag": ColorContrastWcagExplainer,
  "gestalt-principles": GestaltPrinciplesExplainer,
  "ux-laws-fitts-hick": UxLawsFittsHickExplainer,
  "motion-easing-curves": MotionEasingCurvesExplainer,
  "architectural-section-light": ArchitecturalSectionLightExplainer,
  "unit-economics-ltv-cac": UnitEconomicsLtvCacExplainer,
  "funnel-vs-growth-loop": FunnelVsGrowthLoopExplainer,
  "retention-cohort-curve": RetentionCohortCurveExplainer,
  "rice-prioritization": RicePrioritizationExplainer,
  "okr-cascade-alignment": OkrCascadeAlignmentExplainer,
  "cap-table-vesting-cliff": CapTableVestingCliffExplainer,
  "supply-chain-bullwhip": SupplyChainBullwhipExplainer,
  "negotiation-zopa-batna": NegotiationZopaBatnaExplainer,
  "maillard-heat-zones": MaillardHeatZonesExplainer,
  "emulsion-stability": EmulsionStabilityExplainer,
  "salt-fat-acid-heat": FlavorBalanceMatrixExplainer,
  "gluten-hydration-fermentation": SourdoughHydrationGlutenExplainer,
  "coffee-extraction-chart": CoffeeExtractionChartExplainer,
  "espresso-dial-in": EspressoDialInExplainer,
  "coffee-roast-curve": CoffeeRoastCurveExplainer,
  "food-safety-danger-zone": FoodSafetyTempZonesExplainer,
  "circle-of-fifths-harmony": CircleOfFifthsHarmonyExplainer,
  "intervals-scales-modes": IntervalsScalesModesExplainer,
  "rhythm-meter-polyrhythm": RhythmMeterPolyrhythmExplainer,
  "harmonic-overtones-timbre": HarmonicOvertonesTimbreExplainer,
  "adsr-envelope-synthesis": AdsrEnvelopeSynthesisExplainer,
  "eq-frequency-spectrum": EqFrequencySpectrumExplainer,
  "audio-compression-dynamics": AudioCompressionDynamicsExplainer,
  "stereo-field-lufs-mastering": StereoFieldLufsMasteringExplainer,
  "ohms-law-power-circuit": OhmsLawPowerCircuitExplainer,
  "pwm-duty-cycle-signals": PwmDutyCycleSignalsExplainer,
  "stress-strain-materials": StressStrainMaterialsExplainer,
  "torque-gear-ratio-mechanics": TorqueGearRatioMechanicsExplainer,
  "pid-control-loop-response": PidControlLoopResponseExplainer,
  "heat-transfer-thermal-stack": HeatTransferThermalStackExplainer,
  "gdt-tolerance-fit-stackup": GdtToleranceFitStackupExplainer,
  "hardware-evt-dvt-pvt-pipeline": HardwareEvtDvtPvtPipelineExplainer,
  none: null,
};

/** Renders the explainer for a VisualKind, or nothing. */
export function Explainer({ kind }: { kind: VisualKind }) {
  const Cmp = explainerRegistry[kind];
  return Cmp ? <Cmp /> : null;
}
