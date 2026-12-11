// Module ID: 15444
// Function ID: 15445
// Name: GameProfilesServerPreviewExperiment
// Dependencies: [1453, 2]
// Exports: useIsGameProfilesServerPreviewEnabled

// Module 15444 (GameProfilesServerPreviewExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj = { enabled: false };
const obj2 = { name: "2026-10-game-profiles-server-preview", kind: "user", defaultConfig: obj, variations: { 0: obj, 1: { enabled: true } } };
let closure_0 = ApexExperiment.createApexExperiment(obj2);
const result = size.fileFinishedImporting("modules/game_profile/experiments/GameProfilesServerPreviewExperiment.tsx");

export function useIsGameProfilesServerPreviewEnabled(location) {
  const obj = { location: location.location };
  return closure_0.useConfig(obj).enabled;
}
