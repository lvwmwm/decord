// Module ID: 13387
// Function ID: 13388
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5851, 5864, 8294, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13387 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5851 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5864 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8294 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
