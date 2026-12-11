// Module ID: 13430
// Function ID: 13431
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5885, 5898, 8330, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13430 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5885 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5898 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8330 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
