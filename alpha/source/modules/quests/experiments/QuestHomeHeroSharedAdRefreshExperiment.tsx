// Module ID: 9922
// Function ID: 9923
// Name: QuestHomeHeroSharedAdRefreshExperiment
// Dependencies: [1452, 2]

// Module 9922 (QuestHomeHeroSharedAdRefreshExperiment)
import ApexExperiment from "ApexExperiment" /* 1452 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-11-quest-home-hero-shared-ad-refresh", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: false }, 2: { enabled: true }, 3: { enabled: true }, 4: { enabled: true }, 5: { enabled: true }, 6: { enabled: true }, 7: { enabled: true }, 8: { enabled: true }, 9: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/quests/experiments/QuestHomeHeroSharedAdRefreshExperiment.tsx");

export const QuestHomeHeroSharedAdRefreshExperiment = apexExperiment;
