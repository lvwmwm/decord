// Module ID: 20260
// Function ID: 20261
// Name: TrafficContextTestExperiment
// Dependencies: [1454, 2]

// Module 20260 (TrafficContextTestExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-12-super-lettuce", kind: "user", defaultConfig: { tc: null }, variations: { 0: { tc: null }, 1: { tc: "sl-v1" } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/network/TrafficContextTestExperiment.tsx");

export const SUPER_LETTUCE_TC = "sl-v1";
export const TrafficContextTestExperiment = apexExperiment;
