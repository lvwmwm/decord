// Module ID: 15816
// Function ID: 15817
// Name: AmpUpYourProfileNegativeTestExperiment
// Dependencies: [1454, 2]

// Module 15816 (AmpUpYourProfileNegativeTestExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { name: "2026-12-amp-up-your-profile-negative-test", kind: "user", defaultConfig: { dismissOnNavigation: false }, variations: obj2 };
obj2 = { 2: null };
obj2[2] = { dismissOnNavigation: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/AmpUpYourProfileNegativeTestExperiment.tsx");

export default apexExperiment;
