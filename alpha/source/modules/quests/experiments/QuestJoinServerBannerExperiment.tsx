// Module ID: 17618
// Function ID: 17619
// Name: QuestJoinServerBannerExperiment
// Dependencies: [1455, 2]

// Module 17618 (QuestJoinServerBannerExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-12-quest-join-server-banner", kind: "user", defaultConfig: { showBanner: false }, variations: { 0: { showBanner: false }, 1: { showBanner: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/quests/experiments/QuestJoinServerBannerExperiment.tsx");

export const QuestJoinServerBannerExperiment = apexExperiment;
