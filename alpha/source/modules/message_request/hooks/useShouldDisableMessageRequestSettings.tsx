// Module ID: 18159
// Function ID: 18160
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5888, 5901, 8341, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18159 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5888 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5901 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8341 */;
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
