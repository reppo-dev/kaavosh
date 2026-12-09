import type { LearningPath } from "../schema";
import { frontendPath } from "./frontend";
import { backendPath } from "./backend";
import { fullstackPath } from "./fullstack";
import { devopsCloudPath } from "./devops-cloud";
import { mobilePath } from "./mobile";
import { aiMlPath } from "./ai-ml";
import { dataEngineeringPath } from "./data-engineering";
import { cybersecurityPath } from "./cybersecurity";
import { qaTestingPath } from "./qa-testing";
import { systemsOsPath } from "./systems-os";
import { gameDevPath } from "./game-dev";
import { systemDesignPath } from "./system-design";
import { algorithmsPath } from "./algorithms";
import { embeddedIotPath } from "./embedded-iot";
import { blockchainWeb3Path } from "./blockchain-web3";

/**
 * DATA FILE — Learning paths registry. Consumed by: /paths grid page,
 * /paths/[slug] pages (generateStaticParams), landing paths preview.
 * To add a path: create its file here, then push it into this array.
 */
export const learningPaths: LearningPath[] = [
  frontendPath,
  backendPath,
  fullstackPath,
  devopsCloudPath,
  mobilePath,
  aiMlPath,
  dataEngineeringPath,
  cybersecurityPath,
  qaTestingPath,
  systemsOsPath,
  gameDevPath,
  embeddedIotPath,
  blockchainWeb3Path,
  systemDesignPath,
  algorithmsPath,
];

export function getPathBySlug(slug: string): LearningPath | undefined {
  return learningPaths.find((p) => p.slug === slug);
}
