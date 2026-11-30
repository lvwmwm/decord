// Module ID: 13433
// Function ID: 13434
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [6826, 5706, 5714, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13433 (useIsMessageRequestRestrictedViewer)
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5706 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 5714 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 6826 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
