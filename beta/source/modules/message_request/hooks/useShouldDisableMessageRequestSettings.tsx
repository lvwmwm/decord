// Module ID: 18009
// Function ID: 18010
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5834, 5847, 8271, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18009 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5834 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5847 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8271 */;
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
