// Module ID: 17887
// Function ID: 17888
// Name: DefaultDMSettingsExperiment
// Dependencies: [5875, 5874, 5862, 2]
// Exports: shouldAgeVerifyForDMDefaultOff

// Module 17887 (DefaultDMSettingsExperiment)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5862 */;
import AgeGatedFeature from "AgeGatedFeature" /* 5874 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/content_and_social/DefaultDMSettingsExperiment.tsx");

export function shouldAgeVerifyForDMDefaultOff() {
  const obj = RegionalFeatureConfigUtils;
  const isFeatureAgeGatedResult = obj.isFeatureAgeGated(AgeGatedFeature.AgeGatedFeature.DM_PRIVACY_SETTINGS);
  const obj2 = AgeVerificationUtils;
  const tmp2 = obj2.needsAgeVerification() && isFeatureAgeGatedResult;
  return tmp2;
}
