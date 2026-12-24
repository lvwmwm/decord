// Module ID: 13885
// Function ID: 13886
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [6052, 6065, 8512, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13885 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6052 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 6065 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8512 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
