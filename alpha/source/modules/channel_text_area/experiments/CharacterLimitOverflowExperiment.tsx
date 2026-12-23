// Module ID: 13476
// Function ID: 13477
// Name: CharacterLimitOverflowExperiment
// Dependencies: [1456, 2]
// Exports: useIsCharacterLimitOverflowEnabled

// Module 13476 (CharacterLimitOverflowExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-10-composer-character-limit-overflow", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/channel_text_area/experiments/CharacterLimitOverflowExperiment.tsx");

export const CharacterLimitOverflowExperiment = apexExperiment;
export function useIsCharacterLimitOverflowEnabled(autoTrackExposure) {
  let enabled = autoTrackExposure;
  const obj = { autoTrackExposure };
  if (autoTrackExposure) {
    enabled = apexExperiment.useConfig({ location: "ChannelTextAreaContainer" }, obj).enabled;
  }
  return enabled;
}
