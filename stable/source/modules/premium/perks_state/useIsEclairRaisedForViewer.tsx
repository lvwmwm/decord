// Module ID: 10139
// Function ID: 10140
// Name: useIsEclairRaisedForViewer
// Dependencies: [9997, 2]
// Exports: useIsEclairRaisedForViewer

// Module 10139 (useIsEclairRaisedForViewer)
import EclairExperiment2 from "EclairExperiment" /* 9997 */;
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
