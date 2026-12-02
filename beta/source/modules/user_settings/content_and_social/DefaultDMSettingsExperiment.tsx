// Module ID: 17655
// Function ID: 17656
// Name: DefaultDMSettingsExperiment
// Dependencies: [5763, 6888, 6883, 2]
// Exports: shouldAgeVerifyForDMDefaultOff

// Module 17655 (DefaultDMSettingsExperiment)
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5763 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 6883 */;
import AgeGatedFeature from "AgeGatedFeature" /* 6888 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/content_and_social/DefaultDMSettingsExperiment.tsx");

export function shouldAgeVerifyForDMDefaultOff() {
  const obj = RegionalFeatureConfigUtils;
  const isFeatureAgeGatedResult = obj.isFeatureAgeGated(AgeGatedFeature.AgeGatedFeature.DM_PRIVACY_SETTINGS);
  const obj2 = AgeVerificationUtils;
  const tmp2 = obj2.needsAgeVerification() && isFeatureAgeGatedResult;
  return tmp2;
}
