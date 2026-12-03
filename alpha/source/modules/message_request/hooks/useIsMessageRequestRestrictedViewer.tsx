// Module ID: 13182
// Function ID: 13183
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5798, 5811, 8233, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13182 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5798 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5811 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8233 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
