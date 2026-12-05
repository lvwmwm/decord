// Module ID: 13250
// Function ID: 13251
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5862, 5875, 8299, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13250 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5862 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5875 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8299 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
