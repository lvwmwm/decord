// Module ID: 13641
// Function ID: 13642
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5982, 5995, 8438, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13641 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5982 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5995 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8438 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
