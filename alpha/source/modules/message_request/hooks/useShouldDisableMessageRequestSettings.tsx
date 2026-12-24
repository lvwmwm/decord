// Module ID: 18611
// Function ID: 18612
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [6052, 6065, 8512, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18611 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6052 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 6065 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8512 */;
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
