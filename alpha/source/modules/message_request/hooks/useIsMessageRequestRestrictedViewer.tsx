// Module ID: 13353
// Function ID: 13354
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5834, 5847, 8271, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13353 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5834 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5847 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8271 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
