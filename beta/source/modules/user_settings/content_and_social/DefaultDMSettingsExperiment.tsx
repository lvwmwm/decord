// Module ID: 18012
// Function ID: 18013
// Name: DefaultDMSettingsExperiment
// Dependencies: [5849, 5848, 5836, 2]
// Exports: shouldAgeVerifyForDMDefaultOff

// Module 18012 (DefaultDMSettingsExperiment)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5836 */;
import AgeGatedFeature from "AgeGatedFeature" /* 5848 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5849 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/content_and_social/DefaultDMSettingsExperiment.tsx");

export function shouldAgeVerifyForDMDefaultOff() {
  const obj = RegionalFeatureConfigUtils;
  const isFeatureAgeGatedResult = obj.isFeatureAgeGated(AgeGatedFeature.AgeGatedFeature.DM_PRIVACY_SETTINGS);
  const obj2 = AgeVerificationUtils;
  const tmp2 = obj2.needsAgeVerification() && isFeatureAgeGatedResult;
  return tmp2;
}
