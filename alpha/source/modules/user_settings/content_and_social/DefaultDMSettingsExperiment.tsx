// Module ID: 18304
// Function ID: 18305
// Name: DefaultDMSettingsExperiment
// Dependencies: [5986, 5985, 5973, 2]
// Exports: shouldAgeVerifyForDMDefaultOff

// Module 18304 (DefaultDMSettingsExperiment)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5973 */;
import AgeGatedFeature from "AgeGatedFeature" /* 5985 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5986 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/content_and_social/DefaultDMSettingsExperiment.tsx");

export function shouldAgeVerifyForDMDefaultOff() {
  const obj = RegionalFeatureConfigUtils;
  const isFeatureAgeGatedResult = obj.isFeatureAgeGated(AgeGatedFeature.AgeGatedFeature.DM_PRIVACY_SETTINGS);
  const obj2 = AgeVerificationUtils;
  const tmp2 = obj2.needsAgeVerification() && isFeatureAgeGatedResult;
  return tmp2;
}
