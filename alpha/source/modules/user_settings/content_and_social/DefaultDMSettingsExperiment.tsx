// Module ID: 18265
// Function ID: 18266
// Name: DefaultDMSettingsExperiment
// Dependencies: [5970, 5969, 5957, 2]
// Exports: shouldAgeVerifyForDMDefaultOff

// Module 18265 (DefaultDMSettingsExperiment)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5957 */;
import AgeGatedFeature from "AgeGatedFeature" /* 5969 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5970 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/content_and_social/DefaultDMSettingsExperiment.tsx");

export function shouldAgeVerifyForDMDefaultOff() {
  const obj = RegionalFeatureConfigUtils;
  const isFeatureAgeGatedResult = obj.isFeatureAgeGated(AgeGatedFeature.AgeGatedFeature.DM_PRIVACY_SETTINGS);
  const obj2 = AgeVerificationUtils;
  const tmp2 = obj2.needsAgeVerification() && isFeatureAgeGatedResult;
  return tmp2;
}
