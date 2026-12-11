// Module ID: 17912
// Function ID: 17913
// Name: PhoenixSwitchEntrypointExperiment
// Dependencies: [1453, 2]

// Module 17912 (PhoenixSwitchEntrypointExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { name: "2026-11-phoenix-switch-entrypoint", kind: "user", defaultConfig: { enabled: false, requiresNitro: true }, variations: obj2 };
obj2 = { 1: null, 2: { enabled: true, requiresNitro: false } };
obj2[2] = { enabled: true, requiresNitro: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/PhoenixSwitchEntrypointExperiment.tsx");

export default apexExperiment;
