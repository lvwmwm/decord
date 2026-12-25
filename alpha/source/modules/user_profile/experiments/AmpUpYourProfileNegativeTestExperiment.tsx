// Module ID: 16404
// Function ID: 16405
// Name: AmpUpYourProfileNegativeTestExperiment
// Dependencies: [1456, 2]

// Module 16404 (AmpUpYourProfileNegativeTestExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { name: "2026-12-amp-up-your-profile-negative-test", kind: "user", defaultConfig: { dismissOnNavigation: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { dismissOnNavigation: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/AmpUpYourProfileNegativeTestExperiment.tsx");

export default apexExperiment;
