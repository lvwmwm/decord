// Module ID: 17321
// Function ID: 17322
// Name: QuestBarStartQuestOnClickExperiment
// Dependencies: [1453, 2]

// Module 17321 (QuestBarStartQuestOnClickExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-11-quest-bar-start-quest-on-click", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/quests/experiments/QuestBarStartQuestOnClickExperiment.tsx");

export const QuestBarStartQuestOnClickExperiment = apexExperiment;
