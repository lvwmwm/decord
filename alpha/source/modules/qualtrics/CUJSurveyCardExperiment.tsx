// Module ID: 19086
// Function ID: 19087
// Name: CUJSurveyCardExperiment
// Dependencies: [1456, 2]

// Module 19086 (CUJSurveyCardExperiment)
import apex_ApexExperimentDefault from "apex/ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-11-cuj-survey-card", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const tmp2 = apex_ApexExperimentDefault(obj);
const result = size.fileFinishedImporting("modules/qualtrics/CUJSurveyCardExperiment.tsx");

export default tmp2;
