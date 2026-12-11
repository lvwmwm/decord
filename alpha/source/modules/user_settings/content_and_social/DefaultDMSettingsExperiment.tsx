// Module ID: 18094
// Function ID: 18095
// Name: DefaultDMSettingsExperiment
// Dependencies: [5898, 5897, 5885, 2]
// Exports: shouldAgeVerifyForDMDefaultOff

// Module 18094 (DefaultDMSettingsExperiment)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5885 */;
import AgeGatedFeature from "AgeGatedFeature" /* 5897 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5898 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/content_and_social/DefaultDMSettingsExperiment.tsx");

export function shouldAgeVerifyForDMDefaultOff() {
  const obj = RegionalFeatureConfigUtils;
  const isFeatureAgeGatedResult = obj.isFeatureAgeGated(AgeGatedFeature.AgeGatedFeature.DM_PRIVACY_SETTINGS);
  const obj2 = AgeVerificationUtils;
  const tmp2 = obj2.needsAgeVerification() && isFeatureAgeGatedResult;
  return tmp2;
}
