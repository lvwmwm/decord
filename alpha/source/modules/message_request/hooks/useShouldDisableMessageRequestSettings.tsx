// Module ID: 18303
// Function ID: 18304
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5973, 5986, 8423, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18303 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5973 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5986 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8423 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useShouldDisableMessageRequestSettings.tsx");

export function useShouldDisableMessageRequestSettings() {
  const obj = AgeVerificationUtils;
  let isVerifiedTeen = obj.useIsVerifiedTeen();
  const useIsSettingTeenByDefault = RegionalFeatureConfigUtils.useIsSettingTeenByDefault;
  RegionalFeatureConfigUtils;
  if (isVerifiedTeen) {
    isVerifiedTeen = useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  }
  return isVerifiedTeen;
}
