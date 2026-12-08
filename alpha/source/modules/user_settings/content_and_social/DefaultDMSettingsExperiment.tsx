// Module ID: 18025
// Function ID: 18026
// Name: DefaultDMSettingsExperiment
// Dependencies: [5850, 5849, 5837, 2]
// Exports: shouldAgeVerifyForDMDefaultOff

// Module 18025 (DefaultDMSettingsExperiment)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5837 */;
import AgeGatedFeature from "AgeGatedFeature" /* 5849 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5850 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/content_and_social/DefaultDMSettingsExperiment.tsx");

export function shouldAgeVerifyForDMDefaultOff() {
  const obj = RegionalFeatureConfigUtils;
  const isFeatureAgeGatedResult = obj.isFeatureAgeGated(AgeGatedFeature.AgeGatedFeature.DM_PRIVACY_SETTINGS);
  const obj2 = AgeVerificationUtils;
  const tmp2 = obj2.needsAgeVerification() && isFeatureAgeGatedResult;
  return tmp2;
}
