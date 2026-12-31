// Module ID: 14062
// Function ID: 14063
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [6053, 6066, 8510, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 14062 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6053 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 6066 */;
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
