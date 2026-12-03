// Module ID: 20191
// Function ID: 20192
// Name: TrafficContextTestExperiment
// Dependencies: [1453, 2]

// Module 20191 (TrafficContextTestExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-12-super-lettuce", kind: "user", defaultConfig: { tc: null }, variations: { 0: { tc: null }, 1: { tc: "sl-v1" } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/network/TrafficContextTestExperiment.tsx");

export const SUPER_LETTUCE_TC = "sl-v1";
export const TrafficContextTestExperiment = apexExperiment;
