// Module ID: 18048
// Function ID: 18049
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5851, 5864, 8294, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18048 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5851 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5864 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8294 */;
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
