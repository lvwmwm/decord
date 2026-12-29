// Module ID: 13955
// Function ID: 13956
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [6053, 6066, 8513, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13955 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6053 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 6066 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8513 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
