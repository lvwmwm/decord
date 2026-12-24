// Module ID: 19218
// Function ID: 19219
// Name: CUJSurveyCardExperiment
// Dependencies: [1457, 2]

// Module 19218 (CUJSurveyCardExperiment)
import apex_ApexExperimentDefault from "apex/ApexExperiment" /* 1457 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-11-cuj-survey-card", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const tmp2 = apex_ApexExperimentDefault(obj);
const result = size.fileFinishedImporting("modules/qualtrics/CUJSurveyCardExperiment.tsx");

export default tmp2;
