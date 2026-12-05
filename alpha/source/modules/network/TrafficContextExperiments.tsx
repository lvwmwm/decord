// Module ID: 20035
// Function ID: 20036
// Name: TrafficContextExperiments
// Dependencies: [1454, 2]

// Module 20035 (TrafficContextExperiments)
import ApexExperiment_mod from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const obj = { tc: null };
const obj2 = { tc: "sl-v1" };
let ApexExperiment = ApexExperiment_mod;
const obj3 = { name: "2026-12-super-lettuce", kind: "user", defaultConfig: obj, variations: { 0: obj, 1: obj2 } };
const apexExperiment = ApexExperiment.createApexExperiment(obj3);
ApexExperiment = ApexExperiment_mod;
const obj4 = { name: "2026-12-mega-lettuce", kind: "user", defaultConfig: obj, variations: { 0: obj, 1: obj, 2: obj2, 3: obj2, 4: obj2, 5: obj2, 6: obj2, 7: obj2, 8: obj2, 9: obj2, 10: obj2 } };
const apexExperiment1 = ApexExperiment.createApexExperiment(obj4);
const result = size.fileFinishedImporting("modules/network/TrafficContextExperiments.tsx");

export const TC_HEADER_VALUE = "sl-v1";
export const TrafficContextTestExperiment = apexExperiment;
export const TrafficContextRoutingExperiment = apexExperiment1;
