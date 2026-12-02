// Module ID: 13491
// Function ID: 13492
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [6883, 5763, 5771, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13491 (useIsMessageRequestRestrictedViewer)
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5763 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 5771 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 6883 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
