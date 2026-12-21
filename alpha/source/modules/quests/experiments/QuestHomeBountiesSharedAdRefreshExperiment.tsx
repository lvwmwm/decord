// Module ID: 14876
// Function ID: 14877
// Name: QuestHomeBountiesSharedAdRefreshExperiment
// Dependencies: [1455, 2]

// Module 14876 (QuestHomeBountiesSharedAdRefreshExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-11-quest-home-bounties-shared-ad-refresh", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: false }, 2: { enabled: true }, 3: { enabled: true }, 4: { enabled: true }, 5: { enabled: true }, 6: { enabled: true }, 7: { enabled: true }, 8: { enabled: true }, 9: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/quests/experiments/QuestHomeBountiesSharedAdRefreshExperiment.tsx");

export const QuestHomeBountiesSharedAdRefreshExperiment = apexExperiment;
