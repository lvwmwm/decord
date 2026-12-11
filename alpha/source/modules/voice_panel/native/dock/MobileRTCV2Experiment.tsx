// Module ID: 11698
// Function ID: 11699
// Name: MobileRTCV2Experiment
// Dependencies: [1453, 2]
// Exports: isMobileRTCV2Enabled, useIsMobileRTCV2Enabled, useShouldAnimateSpeakerLevels

// Module 11698 (MobileRTCV2Experiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { kind: "user", name: "2026-10-mobile-rtc-v2", defaultConfig: { enabled: false, animateSpeakerLevels: false }, variations: obj2 };
obj2 = { 1: null, 2: { enabled: true, animateSpeakerLevels: false } };
obj2[2] = { enabled: true, animateSpeakerLevels: true };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/MobileRTCV2Experiment.tsx");

export const MobileRTCV2Experiment = apexExperiment;
export function useShouldAnimateSpeakerLevels(VoicePanelDock) {
  const obj = { location: VoicePanelDock };
  return apexExperiment.useConfig(obj).animateSpeakerLevels;
}
export function useIsMobileRTCV2Enabled(ChannelSafeAreaBottom) {
  const obj = { location: ChannelSafeAreaBottom };
  return apexExperiment.useConfig(obj).enabled;
}
export function isMobileRTCV2Enabled(VoicePanelManager) {
  const obj = { location: VoicePanelManager };
  return apexExperiment.getConfig(obj).enabled;
}
