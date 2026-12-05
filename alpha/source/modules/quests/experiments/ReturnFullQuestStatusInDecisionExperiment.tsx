// Module ID: 17013
// Function ID: 17014
// Name: ReturnFullQuestStatusInDecisionExperiment
// Dependencies: [1454, 2]
// Exports: getReturnFullQuestStatusInDecision

// Module 17013 (ReturnFullQuestStatusInDecisionExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-11-return-full-quest-status-in-decision", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true }, 2: { enabled: true }, 3: { enabled: true }, 4: { enabled: true }, 5: { enabled: true }, 6: { enabled: true }, 7: { enabled: true }, 8: { enabled: true }, 9: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/quests/experiments/ReturnFullQuestStatusInDecisionExperiment.tsx");

export const ReturnFullQuestStatusInDecisionExperiment = apexExperiment;
export function getReturnFullQuestStatusInDecision(location) {
  const obj = { location };
  return apexExperiment.getConfig(obj).enabled;
}
