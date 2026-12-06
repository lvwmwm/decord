// Module ID: 20323
// Function ID: 20324
// Name: SoundboardMobileCreationExperiment
// Dependencies: [1454, 2]

// Module 20323 (SoundboardMobileCreationExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { kind: "guild", name: "2026-11-mobile-soundboard-sound-creation", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/soundboard/experiments/SoundboardMobileCreationExperiment.tsx");

export default apexExperiment;
