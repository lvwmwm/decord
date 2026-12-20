// Module ID: 18797
// Function ID: 18798
// Name: CUJSurveyCardExperiment
// Dependencies: [1454, 2]

// Module 18797 (CUJSurveyCardExperiment)
import apex_ApexExperimentDefault from "apex/ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-11-cuj-survey-card", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const tmp2 = apex_ApexExperimentDefault(obj);
const result = size.fileFinishedImporting("modules/qualtrics/CUJSurveyCardExperiment.tsx");

export default tmp2;
