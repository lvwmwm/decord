// Module ID: 13875
// Function ID: 13876
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [6050, 6063, 8508, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13875 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6050 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 6063 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8508 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
