// Module ID: 18902
// Function ID: 18903
// Name: CUJSurveyCardExperiment
// Dependencies: [1455, 2]

// Module 18902 (CUJSurveyCardExperiment)
import apex_ApexExperimentDefault from "apex/ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-11-cuj-survey-card", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const tmp2 = apex_ApexExperimentDefault(obj);
const result = size.fileFinishedImporting("modules/qualtrics/CUJSurveyCardExperiment.tsx");

export default tmp2;
