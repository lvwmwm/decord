// Module ID: 13877
// Function ID: 13878
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [6052, 6065, 8510, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13877 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6052 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 6065 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8510 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
