// Module ID: 10228
// Function ID: 10229
// Name: useIsEclairRaisedForViewer
// Dependencies: [10086, 2]
// Exports: useIsEclairRaisedForViewer

// Module 10228 (useIsEclairRaisedForViewer)
import EclairExperiment2 from "EclairExperiment" /* 10086 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/perks_state/useIsEclairRaisedForViewer.tsx");

export function useIsEclairRaisedForViewer(PremiumFeatureUpsell, showEclairUploadLimit) {
  let enabled = showEclairUploadLimit.showEclairUploadLimit;
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  const obj = { location: PremiumFeatureUpsell };
  if (enabled) {
    enabled = EclairExperiment.useConfig(obj, { autoTrackExposure: enabled }).enabled;
  }
  return enabled;
}
