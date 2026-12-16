// Module ID: 17404
// Function ID: 17405
// Name: QuestJoinServerBannerExperiment
// Dependencies: [1454, 2]

// Module 17404 (QuestJoinServerBannerExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-12-quest-join-server-banner", kind: "user", defaultConfig: { showBanner: false }, variations: { 0: { showBanner: false }, 1: { showBanner: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/quests/experiments/QuestJoinServerBannerExperiment.tsx");

export const QuestJoinServerBannerExperiment = apexExperiment;
