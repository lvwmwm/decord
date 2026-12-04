// Module ID: 13249
// Function ID: 13250
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5862, 5875, 8298, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13249 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5862 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5875 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8298 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
