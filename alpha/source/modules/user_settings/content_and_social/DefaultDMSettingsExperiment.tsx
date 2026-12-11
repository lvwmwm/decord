// Module ID: 18115
// Function ID: 18116
// Name: DefaultDMSettingsExperiment
// Dependencies: [5901, 5900, 5888, 2]
// Exports: shouldAgeVerifyForDMDefaultOff

// Module 18115 (DefaultDMSettingsExperiment)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5888 */;
import AgeGatedFeature from "AgeGatedFeature" /* 5900 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5901 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/content_and_social/DefaultDMSettingsExperiment.tsx");

export function shouldAgeVerifyForDMDefaultOff() {
  const obj = RegionalFeatureConfigUtils;
  const isFeatureAgeGatedResult = obj.isFeatureAgeGated(AgeGatedFeature.AgeGatedFeature.DM_PRIVACY_SETTINGS);
  const obj2 = AgeVerificationUtils;
  const tmp2 = obj2.needsAgeVerification() && isFeatureAgeGatedResult;
  return tmp2;
}
