// Module ID: 18024
// Function ID: 18025
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5837, 5850, 8278, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18024 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5837 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5850 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8278 */;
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
