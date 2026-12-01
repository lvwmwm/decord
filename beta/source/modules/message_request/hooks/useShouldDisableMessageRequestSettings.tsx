// Module ID: 17598
// Function ID: 17599
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [6826, 5706, 5714, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 17598 (useShouldDisableMessageRequestSettings)
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5706 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 5714 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 6826 */;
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
