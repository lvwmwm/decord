// Module ID: 16080
// Function ID: 16081
// Name: AmpUpYourProfileNegativeTestExperiment
// Dependencies: [1455, 2]

// Module 16080 (AmpUpYourProfileNegativeTestExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { name: "2026-12-amp-up-your-profile-negative-test", kind: "user", defaultConfig: { dismissOnNavigation: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { dismissOnNavigation: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/AmpUpYourProfileNegativeTestExperiment.tsx");

export default apexExperiment;
