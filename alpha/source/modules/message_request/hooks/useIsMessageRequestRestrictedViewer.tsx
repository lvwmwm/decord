// Module ID: 13363
// Function ID: 13364
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5837, 5850, 8278, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13363 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5837 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5850 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8278 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
