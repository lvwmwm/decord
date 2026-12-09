// Module ID: 16799
// Function ID: 16800
// Name: ParentAgeAssuranceExperiment
// Dependencies: [1454, 2]

// Module 16799 (ParentAgeAssuranceExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { kind: "user", name: "2026-11-family-center-parent-age-assurance", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/parent_tools/ParentAgeAssuranceExperiment.tsx");

export default apexExperiment;
