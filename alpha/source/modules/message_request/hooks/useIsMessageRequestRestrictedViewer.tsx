// Module ID: 13447
// Function ID: 13448
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5888, 5901, 8335, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13447 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5888 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5901 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8335 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
