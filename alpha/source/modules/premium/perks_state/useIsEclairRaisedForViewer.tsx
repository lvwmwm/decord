// Module ID: 10338
// Function ID: 10339
// Name: useIsEclairRaisedForViewer
// Dependencies: [10195, 2]
// Exports: useIsEclairRaisedForViewer

// Module 10338 (useIsEclairRaisedForViewer)
import EclairExperiment2 from "EclairExperiment" /* 10195 */;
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
