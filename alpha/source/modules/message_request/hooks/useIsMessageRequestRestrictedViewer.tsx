// Module ID: 13758
// Function ID: 13759
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5954, 5967, 8410, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13758 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5954 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5967 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8410 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
