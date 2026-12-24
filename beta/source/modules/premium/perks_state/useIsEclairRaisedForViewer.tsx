// Module ID: 10333
// Function ID: 10334
// Name: useIsEclairRaisedForViewer
// Dependencies: [10190, 2]
// Exports: useIsEclairRaisedForViewer

// Module 10333 (useIsEclairRaisedForViewer)
import EclairExperiment2 from "EclairExperiment" /* 10190 */;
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
