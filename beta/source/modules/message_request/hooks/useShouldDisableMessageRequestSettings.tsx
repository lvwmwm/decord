// Module ID: 18011
// Function ID: 18012
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5836, 5849, 8273, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18011 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5836 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5849 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8273 */;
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
