// Module ID: 17492
// Function ID: 17493
// Name: MobileQuestBarStandardCtaExperiment
// Dependencies: [1455, 2]

// Module 17492 (MobileQuestBarStandardCtaExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-11-mobile-quest-bar-standard-cta", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/quests/experiments/MobileQuestBarStandardCtaExperiment.tsx");

export const MobileQuestBarStandardCtaExperiment = apexExperiment;
