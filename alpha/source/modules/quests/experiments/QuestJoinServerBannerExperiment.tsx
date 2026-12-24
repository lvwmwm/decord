// Module ID: 17752
// Function ID: 17753
// Name: QuestJoinServerBannerExperiment
// Dependencies: [1456, 2]

// Module 17752 (QuestJoinServerBannerExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-12-quest-join-server-banner", kind: "user", defaultConfig: { showBanner: false }, variations: { 0: { showBanner: false }, 1: { showBanner: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/quests/experiments/QuestJoinServerBannerExperiment.tsx");

export const QuestJoinServerBannerExperiment = apexExperiment;
