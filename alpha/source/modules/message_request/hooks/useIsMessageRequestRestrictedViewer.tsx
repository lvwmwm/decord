// Module ID: 13618
// Function ID: 13619
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5973, 5986, 8423, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13618 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5973 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5986 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8423 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
