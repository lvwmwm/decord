// Module ID: 15701
// Function ID: 15702
// Name: MentionBadgeColorsExperiment
// Dependencies: [1453, 2]
// Exports: getMentionBadgeColorsConfig, useMentionBadgeColorsConfig

// Module 15701 (MentionBadgeColorsExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-12-contextual-mention-badge-colors", kind: "user", defaultConfig: { enabled: false, colorUnreadBar: false }, variations: { 0: { enabled: false, colorUnreadBar: false }, 1: { enabled: true, colorUnreadBar: true }, 2: { enabled: true, colorUnreadBar: true } } };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/mention_badge_colors/MentionBadgeColorsExperiment.tsx");

export function useMentionBadgeColorsConfig(location) {
  let autoTrackExposure = arg1;
  if (arg1 === undefined) {
    autoTrackExposure = true;
  }
  const obj = { location };
  return closure_0.useConfig(obj, { autoTrackExposure });
}
export function getMentionBadgeColorsConfig(mention_badge_color_store) {
  const obj = { location: mention_badge_color_store };
  return closure_0.getConfig(obj, { autoTrackExposure: false });
}
