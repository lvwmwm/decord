// Module ID: 13242
// Function ID: 13243
// Name: CharacterLimitOverflowExperiment
// Dependencies: [1455, 2]
// Exports: useIsCharacterLimitOverflowEnabled

// Module 13242 (CharacterLimitOverflowExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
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
