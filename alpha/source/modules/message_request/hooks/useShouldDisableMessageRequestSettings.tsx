// Module ID: 18634
// Function ID: 18635
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [6053, 6066, 8513, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18634 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6053 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 6066 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8513 */;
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
